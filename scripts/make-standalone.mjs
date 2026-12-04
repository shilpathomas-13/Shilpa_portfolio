import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const assetsDir = path.join(distDir, 'assets');
const templatePath = path.join(rootDir, 'src', 'index.html');

const template = fs.readFileSync(templatePath, 'utf8');
const assetFiles = fs.readdirSync(assetsDir);

const cssFile = assetFiles.find((f) => f.endsWith('.css'));
const jsFile = assetFiles.find((f) => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error('Expected built CSS and JS files in dist/assets/');
}

const css = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
const js = fs
  .readFileSync(path.join(assetsDir, jsFile), 'utf8')
  .replace(/<\/script/gi, '<\\/script')
  .replace(/<!--/g, '<\\!--');

let standalone = template.replace(
  '</head>',
  () => `  <style>\n${css}\n  </style>\n  </head>`,
);

standalone = standalone.replace(
  /<script\s+type="module"\s+src="\/src\/main\.tsx"><\/script>/i,
  () => `<script>\n${js}\n  </script>`,
);

fs.writeFileSync(path.join(rootDir, 'index.html'), standalone, 'utf8');

// In dist/, Vite copies public/* to dist/ root rather than dist/public/
const distStandalone = standalone.replace(/\.\/public\//g, './');
fs.writeFileSync(path.join(distDir, 'index.html'), distStandalone, 'utf8');

console.log('Generated standalone index.html for direct file:// viewing.');
