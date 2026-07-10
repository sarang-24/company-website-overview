import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    if (fs.statSync(file).isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) { 
      results.push(file);
    }
  });
  return results;
}

const pattern = /className="([^"]+)"\s+className="([^"]+)"/g;

walk('./src').forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;

  // Replace double className="..." className="..." with a single merged className
  while (pattern.test(content)) {
    content = content.replace(pattern, 'className="$1 $2"');
  }

  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
