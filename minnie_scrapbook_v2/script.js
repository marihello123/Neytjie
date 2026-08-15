const PASS="LiefiesVirNey";
const months=[
["1 Month","December 2025"],["2 Months","January 2026"],["3 Months","February 2026"],["4 Months","March 2026"],
["5 Months","April 2026"],["6 Months","May 2026"],["7 Months","June 2026"],["8 Months","July 2026"],
["9 Months","August 2026"],["10 Months","September 2026"],["11 Months","October 2026"],["12 Months","November 2026"]
];
const firsts=["My first smile","My first laugh","My first roll","My first solid food","My first tooth","My first sit","My first crawl","My first steps"];

function unlock(){const v=document.getElementById("password").value;if(v===PASS){localStorage.setItem("scrapbookUnlocked","1");document.getElementById("lock").style.display="none"}else document.getElementById("wrong").textContent="That password didn't work. Even Minnie would be suspicious. 🎀";}
function show(id){document.querySelectorAll(".page.inner").forEach(x=>x.classList.add("hidden"));document.querySelectorAll("nav button").forEach(x=>x.classList.remove("active"));if(id==="home"){document.querySelector(".cover").classList.remove("hidden")}else{document.getElementById(id).classList.remove("hidden")}window.scrollTo({top:0,behavior:"smooth"})}
function photo(e,id,key){const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=x=>{document.getElementById(id).src=x.target.result;localStorage.setItem(key,x.target.result)};r.readAsDataURL(f)}
function save(id){const e=document.getElementById(id);localStorage.setItem(id,e.value);e.style.outline="2px solid #e8a7ba";setTimeout(()=>e.style.outline="",500)}
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]))}

function buildMonths(){
 const wrap=document.getElementById("monthPages");
 months.forEach((m,i)=>{
  const n=i+1,key="month"+n;
  let photos="";
  for(let p=1;p<=6;p++)photos+=`<figure><img id="${key}p${p}" src="assets/placeholder.svg"><label class="upload">Add photo<input type="file" accept="image/*" onchange="photo(event,'${key}p${p}','${key}p${p}')"></label><figcaption>Memory ${p}</figcaption></figure>`;
  wrap.insertAdjacentHTML("beforeend",`<article class="month-spread"><div class="month-main"><div class="date">${m[1]}</div><h3>${m[0]} 🎀</h3><div class="month-photos">${photos}</div></div><div class="month-side"><h4>What made this month special?</h4><textarea class="month-memory" id="${key}memory" placeholder="Write about her personality, funny moments, favourite things, cuddles, little habits..."></textarea><h4>Little details</h4><div class="stats"><input id="${key}weight" placeholder="Weight"><input id="${key}height" placeholder="Height"></div><h4>My little milestones ✨</h4><textarea class="month-memory" id="${key}milestones" placeholder="What did she learn or do for the first time?"></textarea><button class="save" onclick="saveMonth('${key}')">Save this month</button></div></article>`);
  for(let p=1;p<=6;p++){const s=localStorage.getItem(`${key}p${p}`);if(s)document.getElementById(`${key}p${p}`).src=s}
  ["memory","weight","height","milestones"].forEach(x=>{const s=localStorage.getItem(`${key}${x}`);if(s)document.getElementById(`${key}${x}`).value=s});
 });
}
function saveMonth(k){["memory","weight","height","milestones"].forEach(x=>localStorage.setItem(k+x,document.getElementById(k+x).value));alert("Month saved 🎀");}

function buildWeeks(){const g=document.getElementById("weekGrid");for(let i=1;i<=52;i++){let k="week"+i;g.insertAdjacentHTML("beforeend",`<article class="week"><img id="${k}img" src="assets/placeholder.svg"><label class="upload">Add photo<input type="file" accept="image/*" onchange="photo(event,'${k}img','${k}photo')"></label><h4>Week ${i}</h4><textarea id="${k}note" placeholder="A little memory..."></textarea></article>`);let p=localStorage.getItem(k+"photo"),n=localStorage.getItem(k+"note");if(p)document.getElementById(k+"img").src=p;if(n)document.getElementById(k+"note").value=n;document.getElementById(k+"note").addEventListener("input",e=>localStorage.setItem(k+"note",e.target.value))}}
function buildMilestones(){const g=document.getElementById("milestonesList");firsts.forEach((x,i)=>{g.insertAdjacentHTML("beforeend",`<div class="milestone"><input type="checkbox"><input type="text" value="${esc(x)}"></div>`)})}
function addMilestone(){const e=document.getElementById("newMilestone");if(!e.value.trim())return;document.getElementById("milestonesList").insertAdjacentHTML("beforeend",`<div class="milestone"><input type="checkbox"><input type="text" value="${esc(e.value.trim())}"></div>`);e.value=""}
function restore(){["birthNote","letterText"].forEach(id=>{let x=localStorage.getItem(id);if(x)document.getElementById(id).value=x});["cover","birthPhoto"].forEach((id,i)=>{let x=localStorage.getItem(i?"birthPhoto":"coverPhoto");if(x)document.getElementById(id).src=x})}
function tinyTune(){alert("A tiny birthday tune would play here 🎀")}
document.addEventListener("DOMContentLoaded",()=>{buildMonths();buildWeeks();buildMilestones();restore();if(localStorage.getItem("scrapbookUnlocked")==="1")document.getElementById("lock").style.display="none";show("home")});
