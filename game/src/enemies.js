export const ENEMIES={
 floor1:[
  {id:'crab',name:'Sump Crab',art:'🦀',hp:32,moves:[{kind:'attack',label:'⚔️ Attack 7',damage:7},{kind:'defend',label:'🛡️ Shell Up +8',block:8},{kind:'attack',label:'⚔️ Claw 9',damage:9}]},
  {id:'rat',name:'Drain Rat',art:'🐀',hp:26,moves:[{kind:'attack',label:'⚔️ Bite 6',damage:6},{kind:'debuff',label:'☠️ Sewer Fever: 2 Weak',weak:2},{kind:'attack',label:'⚔️ Bite 8',damage:8}]},
  {id:'eel',name:'Gutter Eel',art:'🐍',hp:30,moves:[{kind:'attack',label:'⚡ Shock 8',damage:8},{kind:'buff',label:'⬆️ Charge +2 Str',strength:2},{kind:'attack',label:'⚡ Shock 7',damage:7}]},
 ],
 floor2:[
  {id:'heron',name:'Flood Heron',art:'🦩',hp:48,moves:[{kind:'attack',label:'⚔️ Spear 11',damage:11},{kind:'debuff',label:'☠️ Mire: 1 Vulnerable',vulnerable:1},{kind:'attack',label:'⚔️ Dive 13',damage:13}]},
  {id:'turtle',name:'Ironback Turtle',art:'🐢',hp:62,moves:[{kind:'defend',label:'🛡️ Fortify +14',block:14},{kind:'attack',label:'⚔️ Ram 12',damage:12},{kind:'buff',label:'⬆️ Harden +2 Str',strength:2}]},
  {id:'squid',name:'Canal Squid',art:'🦑',hp:52,moves:[{kind:'attack',label:'⚔️ Tentacles 5×2',damage:5,hits:2},{kind:'debuff',label:'☠️ Ink: 2 Weak',weak:2},{kind:'attack',label:'⚔️ Crush 14',damage:14}]},
 ],
 elite:[
  {id:'captain',name:'Drowned Captain',art:'🏴‍☠️',hp:82,elite:true,moves:[{kind:'attack',label:'⚔️ Cutlass 14',damage:14},{kind:'buff',label:'⬆️ Rally +3 Str',strength:3},{kind:'attack',label:'⚔️ Broadside 16',damage:16},{kind:'defend',label:'🛡️ Bulkhead +16',block:16}]},
  {id:'gator',name:'Sewer Gator',art:'🐊',hp:90,elite:true,moves:[{kind:'attack',label:'⚔️ Death Roll 15',damage:15},{kind:'debuff',label:'☠️ Drag Down: 1 Vuln',vulnerable:1},{kind:'attack',label:'⚔️ Chomp 17',damage:17}]},
 ],
 boss:{id:'leviathan',name:'THE LEVIATHAN',art:'🐋',hp:150,boss:true,moves:[
  {kind:'attack',label:'🌊 Tail Slam 16',damage:16},
  {kind:'buff',label:'⬆️ Rising Tide +3 Str',strength:3},
  {kind:'attack',label:'⚔️ Maw 10×2',damage:10,hits:2},
  {kind:'debuff',label:'☠️ Drowning Song: 2 Weak',weak:2},
  {kind:'attack',label:'🌊 TIDAL WAVE 22',damage:22},
 ]}
};
export function makeEnemy(t,scale=0){return{...structuredClone(t),maxHp:t.hp+scale,hp:t.hp+scale,block:0,poison:0,vulnerable:0,weak:0,strength:0,turn:0};}
export function intentOf(e){return e.moves[e.turn%e.moves.length];}
