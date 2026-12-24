const {spawnSync}=require('node:child_process');
const suites=[
 'pose-rules','date-chance','court','court-audit','child-requests','home-voices','date-levels','date-conflicts','date-skills','date-scenes','date-affinity','family-scenes','investigation','romance-growth','romance-motives','family-growth','family-exchange',
 'authority','authority-production','continuous-life','world','easy',
 'chapters','romance','relational','family','rivalry','legacy-pledges',
 'causality','dialogue','agency','life','simulation','routes','notebook','places'
];
for(const suite of suites){
 const env={...process.env,...(suite==='family-growth'?{FIXTURES:'1'}:{})};
 const result=spawnSync(process.execPath,['tests/'+suite+'.cjs'],{stdio:'inherit',env});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status||1);
}
console.log('PASS',suites.length,'rule suites');
