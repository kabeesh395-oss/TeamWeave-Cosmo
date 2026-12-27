export function allocate(people,tasks){
 const valid=n=>Number.isInteger(n)&&n>0&&n<=10000;
 if(!people.every(p=>p.id&&p.name&&valid(p.capacity))||!tasks.every(t=>t.id&&t.name&&valid(t.effort)))throw Error("A name and positive integer effort/capacity are required.");
 if(new Set(people.map(p=>p.id)).size!==people.length||new Set(tasks.map(t=>t.id)).size!==tasks.length)throw Error("Duplicate IDs");
 const staff=people.map(p=>({...p,used:0,items:[]}));
 const unassigned=[];
 for(const t of [...tasks].sort((a,b)=>b.effort-a.effort||a.id.localeCompare(b.id))){
  const fits=staff.filter(p=>p.capacity-p.used>=t.effort&&(!t.skill||p.skills.includes(t.skill))).sort((a,b)=>(a.used+t.effort)/a.capacity-(b.used+t.effort)/b.capacity||a.id.localeCompare(b.id));
  if(!fits.length){unassigned.push({...t,reason:t.skill&&!staff.some(p=>p.skills.includes(t.skill))?"No matching skill":"No member has enough remaining capacity"});continue;}
  fits[0].items.push(t);fits[0].used+=t.effort;
 }
 return {members:staff,unassigned};
}
