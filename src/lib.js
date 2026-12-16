export const KEY='splitmate_v1';
export const seed={
 user:{name:'Utkal Sahu',email:'utkal@example.com',currency:'INR'},
 groups:[{id:'g1',name:'College Friends',category:'Friends',members:['Utkal','Aarav','Priya'],createdAt:new Date().toISOString()},{id:'g2',name:'Goa Trip',category:'Trip',members:['Utkal','Aarav','Rohan','Priya'],createdAt:new Date().toISOString()}],
 expenses:[
 {id:'e1',groupId:'g1',title:'Dinner at cafe',amount:1200,payer:'Utkal',category:'Food',date:new Date().toISOString().slice(0,10),split:{Utkal:400,Aarav:400,Priya:400}},
 {id:'e2',groupId:'g1',title:'Cab fare',amount:600,payer:'Aarav',category:'Travel',date:new Date().toISOString().slice(0,10),split:{Utkal:200,Aarav:200,Priya:200}},
 {id:'e3',groupId:'g2',title:'Hotel booking',amount:4000,payer:'Priya',category:'Stay',date:new Date().toISOString().slice(0,10),split:{Utkal:1000,Aarav:1000,Rohan:1000,Priya:1000}}
 ],settlements:[]
};
export function load(){try{return JSON.parse(localStorage.getItem(KEY))||seed}catch{return seed}}
export function save(d){localStorage.setItem(KEY,JSON.stringify(d))}
export const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(n||0);
export function groupBalances(data,gid){
 const g=data.groups.find(x=>x.id===gid);if(!g)return{};
 const b=Object.fromEntries(g.members.map(m=>[m,0]));
 data.expenses.filter(e=>e.groupId===gid).forEach(e=>{b[e.payer]=(b[e.payer]||0)+Number(e.amount);Object.entries(e.split||{}).forEach(([m,v])=>b[m]=(b[m]||0)-Number(v));});
 data.settlements.filter(s=>s.groupId===gid).forEach(s=>{b[s.from]=(b[s.from]||0)+Number(s.amount);b[s.to]=(b[s.to]||0)-Number(s.amount)});
 return b;
}
export function simplify(balances){
 let debtors=[],creditors=[];
 Object.entries(balances).forEach(([name,v])=>{if(v<-.005)debtors.push({name,amount:-v});if(v>.005)creditors.push({name,amount:v})});
 let out=[],i=0,j=0;
 while(i<debtors.length&&j<creditors.length){let x=Math.min(debtors[i].amount,creditors[j].amount);out.push({from:debtors[i].name,to:creditors[j].name,amount:Math.round(x*100)/100});debtors[i].amount-=x;creditors[j].amount-=x;if(debtors[i].amount<.005)i++;if(creditors[j].amount<.005)j++}
 return out;
}
export function uid(){return Math.random().toString(36).slice(2,10)}
