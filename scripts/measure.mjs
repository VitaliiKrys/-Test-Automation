import fs from 'node:fs';
import path from 'node:path';
function files(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const all=files('tests').filter(p=>p.endsWith('.ts'));
const patterns=["getByPlaceholder('Username')","getByTestId('username')","locator('.inventory_item')"];
for(const [name,group] of [['Test specs',all.filter(p=>p.endsWith('.spec.ts'))],['Page objects',files('tests/pages')]]){
  console.log(name);
  for(const p of patterns) console.log(p,group.reduce((n,f)=>n+fs.readFileSync(f,'utf8').split(p).length-1,0));
}
console.log('Original counts:',fs.readFileSync('measurements.json','utf8'));
