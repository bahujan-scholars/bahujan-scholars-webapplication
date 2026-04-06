const fs = require('fs');
const path = require('path');

function getAllFiles(dir, exts) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(getAllFiles(filePath, exts));
    } else if (exts.some(ext => file.endsWith(ext))) {
      results.push(filePath);
    }
  });
  return results;
}

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const original = content;

  // Fix figma:asset/HASH → @/assets/HASH.png
  content = content.replace(/figma:asset\/([a-f0-9]+)/g, '@/assets/$1.png');

  // Fix double .png.png
  content = content.replace(/\.png\.png/g, '.png');

  // Fix relative asset imports → @/assets/
  content = content.replace(/from ['"]\.\.\/assets\//g, 'from "@/assets/');
  content = content.replace(/from ['"]\.\.\/\.\.\/assets\//g, 'from "@/assets/');
  content = content.replace(/from ['"]\.\.\/\.\.\/\.\.\/assets\//g, 'from "@/assets/');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed: ' + filePath);
  }
}

console.log('Fixing figma:asset imports...');
const files = getAllFiles('./src', ['.tsx', '.ts']);
files.forEach(fixFile);
console.log('All done! Total files scanned: ' + files.length);
