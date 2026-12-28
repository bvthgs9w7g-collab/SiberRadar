// Local fallback: node scripts/generate-seo.cjs
const fs=require('node:fs'),path=require('node:path');const {buildSeo}=require('./seo-generator.js');
const root=path.resolve(__dirname,'..'),read=p=>JSON.parse(fs.readFileSync(path.join(root,p),'utf8'));
const files=buildSeo(read('public/data/news.json'),read('public/data/vulnerabilities.json'));
const manifest='scripts/seo-manifest.json';
const previous=fs.existsSync(path.join(root,manifest))?read(manifest):[];
for(const p of previous)if(!Object.hasOwn(files,p)&&/^(?:public\/)?(?:tr|en)\/(?:news|vulnerabilities)\/[a-z0-9][a-z0-9_.-]*\/index\.html$/.test(p))fs.rmSync(path.join(root,p),{force:true});
for(const [p,content] of Object.entries(files)){const target=path.resolve(root,p);if(!target.startsWith(root+path.sep))throw new Error('Unsafe generated path');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content,'utf8')}
console.log('Generated '+Object.keys(files).length+' SEO files');
