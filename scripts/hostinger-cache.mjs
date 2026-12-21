import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
const root=path.resolve('out-hostinger');
const files=await readdir(root,{recursive:true,withFileTypes:true});
const assets=new Map();
for(const f of files.filter(e=>e.isFile())){
 const p=path.join(f.parentPath,f.name);
 const k='/'+path.relative(root,p).split(path.sep).join('/');
 if(/^\/(brand|wcda-assets)\//.test(k)&&/\.(css|png|jpe?g|webp|mp4|svg|js|ico)$/i.test(k)){
   const hash=createHash('sha256').update(await readFile(p)).digest('hex').slice(0,12);
   assets.set(k,k+'?v='+hash);
 }
}
for(const f of files.filter(e=>e.isFile()&&/\.(html|txt)$/.test(e.name))){
 const p=path.join(f.parentPath,f.name);
 const html=await readFile(p,'utf8');
 await writeFile(p,html.replace(/\/(?:brand|wcda-assets)\/[\w./-]+(?=["'\\)\s])/g,k=>assets.get(k)??k));
}
await writeFile(path.join(root,'.htaccess'),`# BEGIN WCDA cache
<IfModule mod_headers.c>
  <FilesMatch "(?i)\\.(html?|txt)$">
    Header unset Expires
    Header unset Cache-Control
    Header always set Cache-Control "no-cache, max-age=0, must-revalidate"
  </FilesMatch>
</IfModule>
# END WCDA cache
`);
