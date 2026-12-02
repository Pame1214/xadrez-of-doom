import {mkdir,copyFile} from 'node:fs/promises';
await mkdir('dist/engine',{recursive:true});
await copyFile('index.html','dist/index.html');
await copyFile('node_modules/chess.js/dist/esm/chess.js','dist/chess.mjs');
for(const ext of ['js','wasm'])await copyFile('node_modules/stockfish/bin/stockfish-19-lite-single.'+ext,'dist/engine/stockfish-19-lite-single.'+ext);
await copyFile('node_modules/stockfish/bin/stockfish-19-asm.js','dist/engine/stockfish-19-asm.js');
await copyFile('node_modules/stockfish.js/stockfish.js','dist/engine/stockfish-10.js');
