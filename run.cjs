const {spawnSync}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
const dir=path.join('reports',new Date().toISOString().replace(/[:.]/g,'-'));
fs.mkdirSync(dir,{recursive:true});
const result=spawnSync(process.execPath,[require.resolve('@cucumber/cucumber/bin/cucumber.js'),'--require-module','ts-node/register','--require','src/**/*.ts','--format','progress','--format',`html:${dir}/report.html`,'--format',`json:${dir}/report.json`,...process.argv.slice(2)],{stdio:'inherit'});
console.log('Reportes:',dir); process.exit(result.status??1);
