const projects=[
 {name:"Courtyard House (Sample)",type:"home",area:"2,400 sq ft",note:"Light-filled family home concept."},
 {name:"Glass Office (Sample)",type:"office",area:"6,000 sq ft",note:"Open workspace with meeting pods."},
 {name:"Corner Retail (Sample)",type:"retail",area:"1,800 sq ft",note:"High-visibility storefront concept."},
 {name:"Hill View Villa (Sample)",type:"home",area:"3,600 sq ft",note:"Terraced villa concept."},
 {name:"Studio Workspace (Sample)",type:"office",area:"3,200 sq ft",note:"Creative team office concept."},
 {name:"Boutique Store (Sample)",type:"retail",area:"950 sq ft",note:"Compact boutique layout concept."}
];
const grid=document.getElementById("projectGrid");
function render(filter){
 const list=projects.filter(p=>filter==="all"||p.type===filter);
 grid.innerHTML=list.map(p=>`<article class="card"><em>${p.type.toUpperCase()}</em><h3>${p.name}</h3><p>${p.note}</p><strong>${p.area}</strong></article>`).join("");
 document.getElementById("noResult").hidden=list.length>0;
}
render("all");
document.querySelectorAll(".filters button").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));
 b.classList.add("active");render(b.dataset.filter);
}));
document.getElementById("calc").addEventListener("click",()=>{
 const rate=+document.getElementById("type").value, area=+document.getElementById("area").value, finish=+document.getElementById("finish").value;
 const out=document.getElementById("result");
 if(!area||area<100){out.textContent="Please enter an area of at least 100 sq ft.";return;}
 out.textContent="Sample estimate: PKR "+Math.round(rate*area*finish).toLocaleString("en-PK")+" (demo rates only, not a quote).";
});
document.querySelectorAll(".faq button").forEach(b=>b.addEventListener("click",()=>b.parentElement.classList.toggle("open")));
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();
 const name=document.getElementById("name").value.trim(),email=document.getElementById("email").value.trim(),msg=document.getElementById("msg").value.trim();
 const out=document.getElementById("formMsg");
 if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||msg.length<10){out.textContent="Please add your name, a valid email and a message of 10+ characters.";return;}
 out.textContent="Thanks, "+name+". This practice form does not send data anywhere.";
 e.target.reset();
});
