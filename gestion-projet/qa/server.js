// Serveur local de test : sert dist/ et délègue /api à api/index.js (comme Vercel)
const http=require('http'),fs=require('fs'),path=require('path');
const root=process.argv[2], dist=path.join(root,'dist/sfaxstore/browser');
const distDir=fs.existsSync(dist)?dist:path.join(root,'dist/sfaxstore');
const handler=require(path.join(root,'api/index.js'));
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.json':'application/json','.webp':'image/webp'};
http.createServer((req,res)=>{
 if(req.url.startsWith('/api')){let b='';req.on('data',c=>b+=c);req.on('end',()=>{req.body=b?JSON.parse(b):{};
  res.status=c=>{res.statusCode=c;return res;};res.json=o=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(o));};res.send=d=>res.end(d);
  handler(req,res);});return;}
 let f=path.join(distDir,decodeURIComponent(req.url.split('?')[0]));
 if(!f.startsWith(distDir)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=path.join(distDir,'index.html');
 res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res);
}).listen(Number(process.argv[3]||4300),()=>console.log('listening'));
