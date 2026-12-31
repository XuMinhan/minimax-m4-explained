const fs = require('node:fs');
const path = require('node:path');
const katex = require('katex');

const root = path.dirname(require.resolve('katex/package.json'));
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const source = fs.readFileSync('src/lesson.html', 'utf8');

// The offline edition needs only WOFF2, with no runtime requests.
const css = read('dist/katex.min.css').replace(
  /src:url\(fonts\/([^)]*?woff2)\)[^}]+/g,
  (_, font) => {
    const data = fs.readFileSync(path.join(root, 'dist/fonts', font)).toString('base64');
    return 'src:url(data:font/woff2;base64,' + data + ') format("woff2")';
  }
);
if (css.includes('url(fonts/')) throw new Error('External font URL in offline bundle');
const page = source
  .replace('/*KATEX*/', () => css)
  .replace(/\$\$([^$]+)\$\$/g, (_, tex) =>
    katex.renderToString(tex, { displayMode: true, throwOnError: true })
  );
fs.writeFileSync('index.html', page + '\n<!-- KaTeX\n' + read('LICENSE') + ' -->');
