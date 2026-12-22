import './style.css';

const h=document.getElementById('name'),b=document.getElementById('enc'),n=h.textContent;let on=false;
b.onclick=()=>{on=!on;h.textContent=on?btoa(n):n;h.style.overflowWrap=on?'anywhere':'';b.textContent=on?'Decode my name':'Encode my name'};
