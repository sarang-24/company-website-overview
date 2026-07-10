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

  // Grey backgrounds in inputs (Contact Form)
  content = content.replace(/bg-slate-700\/50/g, 'bg-slate-100 dark:bg-slate-700/50');
  content = content.replace(/border-slate-600/g, 'border-slate-200 dark:border-slate-600');
  content = content.replace(/text-slate-500/g, 'text-slate-500 dark:text-slate-400');
  content = content.replace(/bg-slate-700(?!\/)/g, 'bg-slate-100 dark:bg-slate-700');
  
  // Testimonial cards / Gradient Backgrounds
  content = content.replace(/bg-gradient-to-br from-indigo-600 to-purple-700/g, 'bg-primary text-primary-foreground');
  content = content.replace(/bg-gradient-to-br from-indigo-[456]00 to-purple-[567]00/g, 'bg-primary text-primary-foreground');
  
  // Buttons with linear gradients
  content = content.replace(/style=\{\{\s*background:\s*'linear-gradient\([^)]+\)'\s*\}\}/g, "className=\"bg-primary text-primary-foreground dark:bg-primary dark:text-primary-foreground\"");
  
  // We need to handle inline styles where classname is also modified. If we just replace style=... it might be okay.
  // Wait, if an element already has a className, appending is harder with simple regex. Let's just do an inline class replacement.
  content = content.replace(/style=\{\{\s*background:\s*`(?:linear-gradient|radial-gradient)[^`]+`\s*\}\}/g, "");
  
  // Specific purple classes
  content = content.replace(/bg-indigo-600/g, 'bg-primary text-primary-foreground');
  content = content.replace(/text-indigo-600/g, 'text-primary dark:text-white');
  content = content.replace(/text-indigo-500/g, 'text-primary dark:text-white');
  content = content.replace(/text-indigo-400/g, 'text-primary dark:text-white');
  content = content.replace(/bg-indigo-500\/10/g, 'bg-primary/5 dark:bg-white/10');
  content = content.replace(/hover:text-indigo-600/g, 'hover:text-primary hover:dark:text-white');
  content = content.replace(/focus:border-indigo-500/g, 'focus:border-primary focus:dark:border-white');
  content = content.replace(/focus:ring-indigo-500\/20/g, 'focus:ring-primary/20 focus:dark:ring-white/20');
  content = content.replace(/hover:border-indigo-500\/30/g, 'hover:border-primary/30 hover:dark:border-white/30');

  // Hardcoded hex colors
  content = content.replace(/color:\s*'#(?:4f46e5|7c3aed)'/g, "color: 'currentColor'");
  
  if (content !== original) {
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
});
