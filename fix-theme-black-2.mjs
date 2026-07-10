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

walk('./src').forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;

  // The very messed up button classes: Let's just fix anything with `bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600` that is duplicated.
  content = content.replace(/(bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600\s*){2,}/g, 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 ');
  
  // Specific fix for "Get Quote" and "View All Services"
  // If their className got completely broken, we need to locate them.
  // E.g., style={{ background: 'linear-gradient(135deg, #4f46e5, #7c3aed)' }}
  // We removed that inline style entirely but replaced it with messy classes.

  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
