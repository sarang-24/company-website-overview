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

  // The original buttons had linear gradients, let's restore something nicer for light mode
  // The dark black is because `bg-primary` in light mode is `#030213`.
  // We want buttons to look good in both light and dark. A nice indigo or blue is often preferred over pure black.
  
  // Replace the harsh `bg-primary` on solid buttons with a nicer color like `bg-blue-600` or back to `bg-indigo-600` 
  // but let's use tailwind's built in colors instead of primary to fix the aesthetics.
  // Actually, the user asked to "remove purple and grey". Blue or Indigo is fine, but maybe just a slightly softer dark color or a pleasant blue.
  // Let's use blue-600 for light mode and blue-500 for dark mode on these primary buttons.
  
  content = content.replace(/className="(.*?)bg-primary text-primary-foreground(.*?)bg-primary text-primary-foreground(.*?)bg-primary text-primary-foreground\s*"/g, 'className="$1bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600$2"');
  
  // Clean up any weird duplicated classes we might have made
  content = content.replace(/bg-primary text-primary-foreground dark:bg-primary dark:text-primary-foreground/g, 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600');
  content = content.replace(/bg-primary text-primary-foreground/g, 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600');
  
  // Timeline dots
  content = content.replace(/bg-primary dark:bg-white/g, 'bg-blue-600 dark:bg-blue-400');
  content = content.replace(/bg-primary/g, 'bg-blue-600');
  content = content.replace(/text-primary dark:text-white/g, 'text-blue-600 dark:text-blue-400');
  content = content.replace(/text-primary/g, 'text-blue-600');
  
  // Icons that were previously text-primary should be text-blue-600
  

  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
