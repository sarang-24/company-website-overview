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

  content = content.replace(/dark:text-slate-600 dark:text-slate-400/g, 'dark:text-slate-400');
  content = content.replace(/dark:text-slate-700 dark:text-slate-300/g, 'dark:text-slate-300');
  content = content.replace(/border-border dark:border-border/g, 'border-border');
  content = content.replace(/text-slate-600 dark:text-slate-600 dark:text-slate-400/g, 'text-slate-600 dark:text-slate-400');
  content = content.replace(/bg-primary text-primary-foreground text-foreground dark:text-white/g, 'bg-primary text-primary-foreground');
  content = content.replace(/dark:border-border dark:border-slate/g, 'dark:border-slate');
  
  // also clean up any duplicate bg-card
  content = content.replace(/bg-card dark:bg-card/g, 'bg-card');
  content = content.replace(/bg-background dark:bg-background/g, 'bg-background');

  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
