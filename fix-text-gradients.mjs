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

  // Replace all text gradients with simple blue text 
  content = content.replace(/bg-gradient-to-[a-z]+ from-[a-z]+-\d+ to-[a-z]+-\d+ bg-clip-text text-transparent/g, 'text-blue-600 dark:text-blue-400');
  content = content.replace(/text-transparent bg-clip-text bg-gradient-to-[a-z]+ from-[a-z]+-\d+ to-[a-z]+-\d+/g, 'text-blue-600 dark:text-blue-400');
  
  // Specific catch for the CountUp one if the regex misses it
  content = content.replace(/bg-gradient-to-r from-indigo-600 to-primary-600 bg-clip-text text-transparent/g, 'text-blue-600 dark:text-blue-400');
  content = content.replace(/text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-primary-400/g, 'text-blue-600 dark:text-blue-400');
  content = content.replace(/text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-primary-500 dark:from-indigo-400 dark:to-primary-400/g, 'text-blue-600 dark:text-blue-400');

  // Any other rogue instances of pruple/indigo gradients
  content = content.replace(/from-indigo-\d+ to-primary-\d+/g, 'text-blue-600 dark:text-blue-400');

  if (content !== original) {
    fs.writeFileSync(file, content);
  }
});
