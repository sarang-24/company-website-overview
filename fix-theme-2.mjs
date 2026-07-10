import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) { 
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;

  // Grey backgrounds in sections and cards
  content = content.replace(/bg-slate-800\/50/g, 'bg-card dark:bg-slate-800/50');
  content = content.replace(/bg-slate-800(?!\/)/g, 'bg-card dark:bg-slate-800');
  content = content.replace(/bg-slate-900(?!\/)/g, 'bg-background dark:bg-slate-900');
  content = content.replace(/bg-slate-100\/5\/10/g, 'bg-slate-100 dark:bg-slate-800/50'); 
  content = content.replace(/border-slate-700\/50/g, 'border-border dark:border-slate-700/50');
  content = content.replace(/border-slate-800/g, 'border-border dark:border-slate-800');
  content = content.replace(/text-slate-400/g, 'text-slate-600 dark:text-slate-400');
  content = content.replace(/text-slate-300/g, 'text-slate-700 dark:text-slate-300');
  content = content.replace(/bg-slate-50\s+dark:bg-slate-100/g, 'bg-slate-50 dark:bg-slate-800');

  // Any remaining 'pruer' (purple)
  content = content.replace(/bg-purple-600/g, 'bg-primary dark:bg-white text-primary-foreground dark:text-primary');
  content = content.replace(/text-purple-600/g, 'text-primary dark:text-white');
  content = content.replace(/bg-purple-100/g, 'bg-primary/10 dark:bg-white/10');
  content = content.replace(/purple/gi, 'primary'); // Be careful, but primary is replacing purple
  
  // Specific fix for the Timeline items which had purple backgrounds
  content = content.replace(/bg-primary-500/g, 'bg-primary');
  content = content.replace(/text-primary-400/g, 'text-primary dark:text-white');
  content = content.replace(/text-primary-[1-9]00/g, 'text-primary dark:text-white');
  content = content.replace(/bg-primary-[1-9]00/g, 'bg-primary dark:bg-white');
  
  // Undo mistakes from regex if any
  content = content.replace(/bg-card\s+dark:bg-card/g, 'bg-card');
  content = content.replace(/bg-background\s+dark:bg-background/g, 'bg-background');
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
});