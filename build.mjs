import {build} from 'esbuild';
await build({entryPoints:['src/App.jsx'],bundle:true,minify:true,outfile:'public/app.js',define:{'process.env.NODE_ENV':'"production"'}});
