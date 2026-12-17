const fs = require('node:fs');
const { buildSync } = require('esbuild');
const read = file => fs.readFileSync(file, 'utf8');
const previous = read('index.html');
const background = previous.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/)[1];
const voices = previous.match(/const voices=(\[.*?\]),tasks=/)[1];
const [lines, tasks] = JSON.parse(read('src/data.json'));
if (JSON.parse(voices).length !== lines.length) throw Error('Количество реплик и аудиозаписей отличается');
const { outputFiles } = buildSync({
  entryPoints: ['src/main.js'], bundle: true, minify: true, write: false
});
const page = read('src/page')
  .replace('@@JS@@', () => outputFiles[0].text)
  .replace('@@BG@@', () => background)
  .replace('@@SND@@', () => voices)
  .replace('@@TASKS@@', () => JSON.stringify(tasks));
fs.writeFileSync('index.html', page);
