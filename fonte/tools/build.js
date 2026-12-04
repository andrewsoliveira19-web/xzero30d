const fs=require('fs'),r=p=>fs.readFileSync(p,'utf8');
const V='vendor/';
const head=`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0B0B0D"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="XZERO 30D">
<title>XZERO 30D — Postura & Glúteo</title>
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="icon-192.png"><link rel="icon" href="icon-192.png">
<style>${r('src/fonts.css')}${r('src/app.css')}</style></head><body><div id="root"></div>
<script>${r(V+'react-18.2.0/umd/react.production.min.js')}</script>
<script>${r(V+'react-dom-18.2.0/umd/react-dom.production.min.js')}</script>
<script>${r(V+'htm-3.1.1/dist/htm.umd.js')}</script>
<script>${r('src/rig.js')}</script>
<script>${r('src/data.js')}</script>
<script>${r('src/app.js')}</script>
</body></html>`;
fs.mkdirSync('dist/app',{recursive:true});
fs.writeFileSync('dist/app/index.html',head.replace(/<\/script>(?=[\s\S]*<\/script>)/g, s=>s)); 
console.log('ok', head.length);
