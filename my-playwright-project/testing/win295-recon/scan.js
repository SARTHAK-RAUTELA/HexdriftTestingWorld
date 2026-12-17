const fs=require('fs');const s=fs.readFileSync(__dirname+'/out/bundle.js','utf8');
function objAt(st){let d=0,q=false,e=false;for(let i=st;i<s.length;i++){const c=s[i];if(q){if(e)e=false;else if(c==='\\')e=true;else if(c==='"')q=false;continue}if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)return s.slice(st,i+1)}}}
const re=/\{"id":"(10035[0-9]{4})","name":"Test/g;let m;
while((m=re.exec(s))){const r=objAt(m.index);if(!r)continue;const tags=[...new Set(r.match(/cre-t-\d+|WIN\d{3}|Cro\d+mode/gi)||[])].slice(0,6);
const t=(r.match(/"type":"([a-z\/]+)"/)||[])[1],st=(r.match(/"status":"([a-z]+)"/)||[])[1],aud=(r.match(/"audiences":\[([^\]]*)\]/)||[])[1];
console.log(m[1],t,st,'aud',aud,tags.join(','));}
for(const a of ['10034198']){const i=s.indexOf('{"id":"'+a+'"');console.log(a,objAt(i))}
