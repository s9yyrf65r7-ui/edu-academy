# Озвучка заданий

Учебный плеер загружает один MP3 по нажатию. Записи доступны без подписки и без запроса к EDU AI. В аудировании есть обычный и замедленный режимы. Если сеть недоступна, загрузка длится дольше четырёх секунд или файл отсутствует, приложение пробует системный голос для выбранного языка. При смене задания, экрана или записи предыдущее воспроизведение отменяется.

## Источники записей

Тексты взяты из учебных материалов EDU Academy. Записи синтезированы локально в Piper, 22 050 Гц, моно, MP3 64 кбит/с. В репозитории хранятся готовые записи. Модели и исходные датасеты в приложение не входят.

| Язык | Голос и карточка модели | Обучающий набор по карточке модели |
| --- | --- | --- |
| Английский | [Kristin](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/kristin/medium/MODEL_CARD) | LibriVox, public domain |
| Немецкий | [Thorsten](https://huggingface.co/rhasspy/piper-voices/blob/main/de/de_DE/thorsten/medium/MODEL_CARD) | Thorsten Voice, CC0 |
| Испанский | [DaveFX](https://huggingface.co/rhasspy/piper-voices/blob/main/es/es_ES/davefx/medium/MODEL_CARD) | OHF Voice, CC0 |
| Французский | [SiWiS](https://huggingface.co/rhasspy/piper-voices/blob/main/fr/fr_FR/siwis/medium/MODEL_CARD) | [The SIWIS French Speech Synthesis Database](https://datashare.is.ed.ac.uk/handle/10283/2353), University of Edinburgh, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Китайский | [Chaowen](https://huggingface.co/rhasspy/piper-voices/blob/main/zh/zh_CN/chaowen/medium/MODEL_CARD) | OHF Voice, CC0 |

## Обновление после правок в курсе

Из корня проекта в отдельном виртуальном окружении Python 3.12 с Node.js 22 или выше выполните команды ниже. Установите только нужные модели, если меняется один язык. Каждой модели нужны оба файла с расширениями .onnx и .onnx.json в каталоге вне репозитория.

```bash
python3 -m pip install piper-tts==1.9.2 lameenc==1.9.0 pypinyin==0.56.0 sentence-stream==1.4.0 unicode-rbnf==2.5.2
python3 -m piper_tts.download_voices --download-dir /tmp/edu-voices en_US-kristin-medium de_DE-thorsten-medium es_ES-davefx-medium fr_FR-siwis-medium zh_CN-chaowen-medium
python3 scripts/render-lesson-voice.py /tmp/edu-voices
node scripts/check-lesson-audio.mjs
node scripts/test-lesson-audio.cjs
```

Сборка добавляет только отсутствующие записи. Список текстов и путей выводит `node scripts/lesson-lines.mjs`. При замене всего голоса обновите версию пути в `lesson-audio.js`. Протестируйте отдельные буквы, короткие слова, длинные реплики, оба темпа и отмену при переходе дальше. Для последнего теста нужны Playwright и Chromium, при необходимости укажите CHROMIUM_PATH.
