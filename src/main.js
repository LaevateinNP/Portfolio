import './style.css';
const $=s=>document.querySelector(s);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// matrix rain
const cv=$('#rain'),cx=cv.getContext('2d');let cols,drops;
function size(){cv.width=innerWidth;cv.height=innerHeight;cols=Math.floor(cv.width/16);drops=Array(cols).fill(0).map(()=>Math.random()*-50)}
size();addEventListener('resize',size);
const chars='01アイウエオカキクケコ{}<>/$#';
function rain(){cx.fillStyle='rgba(5,8,13,.12)';cx.fillRect(0,0,cv.width,cv.height);cx.fillStyle='#39ff88';cx.font='14px monospace';
 drops.forEach((y,i)=>{cx.fillText(chars[Math.random()*chars.length|0],i*16,y*16);drops[i]=y*16>cv.height&&Math.random()>.97?0:y+1})}
if(!still)setInterval(rain,60);

// typed roles
const roles=['Cybersecurity student','Digital forensics learner','CTF player','Future security analyst'];
let r=0,k=0,del=false;const t=$('#typed');
function type(){const w=roles[r];t.textContent=w.slice(0,k);
 if(still){t.textContent=roles[0];return}
 if(!del&&k===w.length){del=true;return setTimeout(type,1400)}
 if(del&&k===0){del=false;r=(r+1)%roles.length}
 k+=del?-1:1;setTimeout(type,del?35:70)}
type();

// reveal on scroll
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// crypto lab
const rot13=s=>s.replace(/[a-z]/gi,c=>{const b=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-b+13)%26+b)});
async function lab(){const v=$('#in').value,b=new TextEncoder().encode(v);
 $('#o-b64').textContent=btoa(String.fromCharCode(...b));
 $('#o-rot').textContent=rot13(v);
 $('#o-hex').textContent=[...b].map(x=>x.toString(16).padStart(2,'0')).join(' ');
 try{const h=await crypto.subtle.digest('SHA-256',b);$('#o-sha').textContent=[...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,'0')).join('')}
 catch{$('#o-sha').textContent='Needs a secure (https) page'}}
$('#in').addEventListener('input',lab);lab();

// terminal
const log=$('#log'),cmd=$('#cmd');
const out={
 help:'Commands: whoami, skills, projects, ctf, contact, clear',
 whoami:'Pratiyush Bikram Karki\nCybersecurity & digital forensics student\nSoftwarica College of IT & E-Commerce (Coventry University)',
 skills:'Email, network, mobile, memory and disk forensics\nALEAPP, SPF/DKIM checks, EXIF analysis\nPython, Node.js, report writing',
 projects:'1. Password manager\n2. Applied forensics investigation\n3. Business impact analysis\n4. FitMind AI report',
 ctf:'Mobile forensics (ALEAPP)\nEmail forensics (phishing analysis)',
 contact:'pkarki054@gmail.com\ngithub.com/LaevateinNP\nlinkedin.com/in/pratiyushkarki6767'};
cmd.addEventListener('keydown',e=>{if(e.key!=='Enter')return;
 const c=cmd.value.trim().toLowerCase();cmd.value='';
 const a=document.createElement('div');a.textContent='$ '+c;log.append(a);
 if(c==='clear')log.textContent='';
 else if(c){const o=document.createElement('div');o.textContent=out[c]||`command not found: ${c}. Try help`;log.append(o)}
 $('#term').scrollTop=1e6});
