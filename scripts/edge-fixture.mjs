import fs from 'node:fs';
// Include the very same guard used in the deployed functions in network-free fixtures.
export const guard=fs.readFileSync('supabase/functions/_shared/guard.ts','utf8').replace(/^export /gm,'')+'\n';
