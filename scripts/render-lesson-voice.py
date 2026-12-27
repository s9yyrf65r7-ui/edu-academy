"""Build the academy's course clips locally. No network calls, student data, or app secrets."""

import json, pathlib, re, subprocess, sys
import numpy as np
import lameenc
import onnxruntime as ort
from piper_tts import PiperVoice
from piper_tts.config import SynthesisConfig, PiperConfig

models = {
    "en": "en_US-kristin-medium",
    "de": "de_DE-thorsten-medium",
    "fr": "fr_FR-siwis-medium",
    "es": "es_ES-davefx-medium",
    "zh": "zh_CN-chaowen-medium",
}
rate = 22050
model_dir = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else pathlib.Path(".")


def voice_for(model):
    model = str(model_dir / model)
    opt = ort.SessionOptions()
    opt.intra_op_num_threads = 1
    opt.inter_op_num_threads = 1
    opt.add_session_config_entry("session.intra_op.allow_spinning", "0")
    v = PiperVoice(
        config=PiperConfig.from_dict(
            json.loads(pathlib.Path(model + ".onnx.json").read_text())
        ),
        session=ort.InferenceSession(
            model + ".onnx", sess_options=opt, providers=["CPUExecutionProvider"]
        ),
    )
    if pathlib.Path(model).name.startswith("zh_"):
        from piper_tts.phonemize_chinese import ChinesePhonemizer
        from pypinyin import lazy_pinyin, Style

        # The corpus uses written-out numbers, no digits. Use a lightweight local
        # Mandarin frontend rather than downloading a second neural network.
        from unicode_rbnf import RbnfEngine

        def g2p(s):
            syllables = lazy_pinyin(
                s,
                style=Style.TONE3,
                tone_sandhi=True,
                neutral_tone_with_five=True,
                errors=list,
            )
            assert len(syllables) == len(s), s
            for i, ch in enumerate(s):
                if ch in "的吗吧呢" or (
                    ch == "了" and not s[i:].startswith(("了解", "了结"))
                ):
                    syllables[i] = {
                        "了": "le5",
                        "的": "de5",
                        "吗": "ma5",
                        "吧": "ba5",
                        "呢": "ne5",
                    }[ch]
                if syllables[i] == ch:
                    syllables[i] = None
                if s[max(0, i - 1) : i + 1] in ("名字", "孩子", "椅子", "杯子", "桌子"):
                    syllables[i] = "zi5"
                if s[max(0, i - 1) : i + 1] == "喜欢":
                    syllables[i] = "huan5"
            return [syllables]

        class Mandarin(ChinesePhonemizer):
            def __init__(self):
                self.g2p = g2p
                self.number_engine = RbnfEngine.for_language("zh")

        v._chinese_phonemizer = Mandarin()
    return v


def render(voice, lang, text):
    # Grammar hints in parentheses are not part of the target sentence.
    text = (
        re.sub(r"\s+\([^()]*\)$", "", text)
        .replace("’", "'")
        .replace("…", ", ")
        .replace("/", ", ")
        .strip()
    )
    if lang == "en" and re.fullmatch(r"(The )?Letter [A-Z]", text):
        # A pause separates the letter name from the word before it.
        text = text[:-2] + ", " + ("zee" if text.endswith("Z") else text[-1])
    if text and text[-1] not in ".!?。！？":
        text += "。" if lang == "zh" else "."
    opts = SynthesisConfig(
        length_scale={"en": 1.07, "de": 1.06, "fr": 1.09, "es": 1.09, "zh": 1.08}[lang],
        noise_scale=0.54,
        noise_w_scale=0.40,
    )
    audio = []
    for part in voice.synthesize(text, opts):
        wave = part.audio_float_array
        assert part.sample_rate == rate
        if not np.all(np.isfinite(wave)) or np.max(np.abs(wave)) < 0.1:
            raise ValueError(text)
        nz = np.flatnonzero(np.abs(wave) > 0.006)
        wave = wave[max(0, nz[0] - 900) : nz[-1] + 2205]
        if audio:
            audio.append(np.zeros(int(rate * 0.14), np.float32))
        audio.append(wave)
    x = np.concatenate(audio)
    # Consistent level, soft peaks and a short safety margin at both ends.
    active = x[np.abs(x) > 0.015]
    rms = np.sqrt(np.mean(active**2))
    x = 0.92 * np.tanh(x * min(1.7, 0.19 / rms))
    x = np.pad(x, (900, 2100))
    enc = lameenc.Encoder()
    enc.set_bit_rate(64)
    enc.set_in_sample_rate(rate)
    enc.set_channels(1)
    enc.set_quality(2)
    return bytes(
        enc.encode(np.rint(x * 32767).astype("<i2").tobytes()) + enc.flush()
    ), len(x) / rate


def main():
    assets = json.loads(subprocess.check_output(["node", "scripts/lesson-lines.mjs"]))
    for lang, records in assets.items():
        voice = None
        added = 0
        for record in records:
            dest = pathlib.Path(record["file"])
            if dest.is_file():
                continue
            if voice is None:
                voice = voice_for(models[lang])
            data, _ = render(voice, lang, record["text"])
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            added += 1
        print(lang, added, "new recordings")


if __name__ == "__main__":
    main()
