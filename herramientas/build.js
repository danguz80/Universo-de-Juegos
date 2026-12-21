const fs = require('fs'), path = require('path'), babel = require('@babel/core'), esbuild = require('esbuild');
const SRC = process.argv[2], OUT = process.argv[3];
fs.mkdirSync(OUT, { recursive: true });
const opts = { presets: [['@babel/preset-env', { targets: { chrome: '38' }, modules: false }]], babelrc: false, configFile: false, compact: false, sourceType: 'script' };
const tr = code => babel.transformSync(code, opts).code;
// polyfills
fs.writeFileSync(path.join(__dirname, 'pf.js'), "import 'core-js/stable'; import 'regenerator-runtime/runtime';");
esbuild.buildSync({ entryPoints: [path.join(__dirname, 'pf.js')], bundle: true, minify: true, format: 'iife', target: 'es5', outfile: path.join(OUT, 'compat.js'), logLevel: 'error', supported: { 'arrow': false, 'const-and-let': false } });
for (const f of fs.readdirSync(SRC)) {
  const src = path.join(SRC, f), dst = path.join(OUT, f);
  if (f.endsWith('.js')) fs.writeFileSync(dst, tr(fs.readFileSync(src, 'utf8')));
  else if (f.endsWith('.html')) {
    let h = fs.readFileSync(src, 'utf8');
    h = h.replace(/<script>([\s\S]*?)<\/script>/g, (m, c) => '<script>' + tr(c) + '</script>');
    h = h.replace('<script src=', '<script src="compat.js"></script>\n<script src=');
    fs.writeFileSync(dst, h);
  } else fs.copyFileSync(src, dst);
}
console.log(fs.readdirSync(OUT).map(f => f + ' ' + fs.statSync(path.join(OUT, f)).size).join('\n'));
