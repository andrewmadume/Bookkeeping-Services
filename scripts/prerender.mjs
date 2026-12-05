import fs from 'node:fs';
import path from 'node:path';
const raw=fs.readFileSync('dist/index.html','utf8');
const base=process.env.BASE_PATH||'/';
const origin=(process.env.VITE_SITE_URL||'').replace(/\/$/,'');
const routes=[['','Financial clarity starts here'],['about','About us'],['services','Professional bookkeeping services'],['industries','Industries we support'],['packages','Bookkeeping packages and pricing'],['process','Our bookkeeping process'],['resources','Financial resources'],['contact','Request a bookkeeping quote'],['privacy','Privacy notice']];
const source=fs.readFileSync('src/data.ts','utf8');
for(const match of source.matchAll(/slug:'([^']+)',title:'([^']+)',category:/g))routes.push(['resources/'+match[1],match[2]]);
for(const [route,title] of routes){const url=origin?origin+'/'+route:'';const metadata=`<meta property="og:title" content="${title} | Bookkeeping Services"/><meta property="og:type" content="website"/><meta property="og:description" content="Professional bookkeeping and financial administration for small and growing businesses."/>${url?`<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/><meta property="og:image" content="${origin}/social.svg"/>`:''}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'ProfessionalService',name:'Bookkeeping Services',description:'Bookkeeping and financial administration support',...(origin?{url:origin}:{})})}</script>`;const html=raw.replace(/<title>.*?<\/title>/,`<title>${title} | Bookkeeping Services</title>`).replace('</head>',metadata+'</head>');const dir=path.join('dist',route);fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'index.html'),html)}
fs.writeFileSync('dist/404.html',raw.replace(/<title>.*?<\/title>/,'<title>Page not found | Bookkeeping Services</title>').replace('</head>','<meta name="robots" content="noindex"/></head>'));
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\n${origin?`Sitemap: ${origin}/sitemap.xml\n`:''}`);
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${origin?routes.filter(([r])=>r!=='privacy').map(([r])=>`<url><loc>${origin}/${r}</loc></url>`).join(''):''}</urlset>`);
console.log(`Prepared ${routes.length} route entry points and SEO files. ${origin?'Canonical origin: '+origin:'Set VITE_SITE_URL to enable canonical URLs and sitemap entries.'}`);
