const pick=a=>a[Math.floor(Math.random()*a.length)];
export function generateMap(){
 const floors=[];
 for(let f=1;f<=3;f++){
  const rows=[];
  for(let r=0;r<4;r++){
   let types;
   if(f===3&&r===3)types=['boss'];
   else if(r===0)types=['combat','combat','event'];
   else if(r===1)types=['combat','elite','shop'];
   else if(r===2)types=['rest','combat','event'];
   else types=['elite','rest','shop'];
   rows.push(types.map((type,i)=>({id:`${f}-${r}-${i}`,floor:f,row:r,type,done:false,art:{combat:'⚔️',elite:'💀',rest:'🔥',shop:'🛒',event:'❓',boss:'🐋'}[type],label:{combat:'Combat',elite:'Elite',rest:'Rest Site',shop:'Shop',event:'Event',boss:'BOSS'}[type]})));
  }
  floors.push(rows);
 }
 return floors;
}
export function sampleMap(){const m=generateMap();m[0][0][0].done=true;return m;}
