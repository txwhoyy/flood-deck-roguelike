export const RELICS=[
{id:'boots',name:'Waders',art:'🥾',text:'Start each combat with 6 Block.',startBlock:6},
{id:'compass',name:'Brass Compass',art:'🧭',text:'Draw 1 extra card on turn 1.',firstDraw:1},
{id:'lantern',name:'Harbor Lantern',art:'🏮',text:'+1 Energy on turn 1.',firstEnergy:1},
{id:'heart',name:'Coral Heart',art:'🪸',text:'+12 Max HP and heal 12.',maxHp:12},
{id:'hook',name:'Rusty Hook',art:'🪝',text:'Attacks deal +1 damage.',attackBonus:1},
{id:'pearl',name:'Tide Pearl',art:'🦪',text:'Water damage to you is halved.',waterResist:true},
{id:'sail',name:'Patched Sail',art:'⛵',text:'Heal 4 after each combat.',healAfter:4},
{id:'coin',name:'Sunken Doubloon',art:'🪙',text:'Gain 25% more gold.',goldBonus:.25},
{id:'bell',name:'Diving Bell',art:'🔔',text:'At Water 10+, gain 1 Energy each turn.',deepEnergy:true},
{id:'fang',name:'Shark Fang',art:'🦈',text:'Start combat with 1 Strength.',startStrength:1},
{id:'bottle',name:'Message Bottle',art:'🍾',text:'First card each combat costs 0.',freeFirst:true},
{id:'anchor',name:'Tiny Anchor',art:'⚓',text:'Gain 3 Block whenever Water rises to a multiple of 5.',anchorBlock:3},
];
export const relicById=id=>RELICS.find(r=>r.id===id);
