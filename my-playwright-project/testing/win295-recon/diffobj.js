const fs=require('fs');
const load=f=>fs.readFileSync(__dirname+'/out/'+f,'utf8');
function objAt(s,st){let d=0,q=false,e=false;for(let i=st;i<s.length;i++){const c=s[i];if(q){if(e)e=false;else if(c==='\\')e=true;else if(c==='"')q=false;continue}if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'){d--;if(!d)return s.slice(st,i+1)}}}
const A=load(process.argv[2]||'bundle-r1.js'),B=load('bundle.js');
const ids=new Set();for(const s of [A,B]){const re=/\{"id":"(100\d{5,6})"/g;let m;while((m=re.exec(s)))ids.add(m[1]);}
for(const id of ids){const g=s=>{const i=s.indexOf('{"id":"'+id+'"');return i<0?null:objAt(s,i)};const a=g(A),b=g(B);if(a!==b){console.log('=== CHANGED',id,'r1len',a&&a.length,'nowlen',b&&b.length);
 if(a&&b){let i=0;while(i<a.length&&a[i]===b[i])i++;let j=0;while(j<a.length-i&&j<b.length-i&&a[a.length-1-j]===b[b.length-1-j])j++;console.log(' OLD:',a.slice(Math.max(0,i-150),a.length-j+50));console.log(' NEW:',b.slice(Math.max(0,i-150),b.length-j+50));}else console.log((a||b).slice(0,600));}}
