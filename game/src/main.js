import {CARDS,byId,STARTER_DECK,rewardPool} from './cards.js';
import {ENEMIES,makeEnemy,intentOf} from './enemies.js';
import {RELICS,relicById} from './relics.js';
import {generateMap,sampleMap} from './map.js';
import {newCombat,playCard,endTurn,shuffle} from './combat.js';

const app=document.getElementById('app');
const shot=new URLSearchParams(location.search).get('shot');
let run,combat,map,floor=1,row=0,rewardCards=[],rewardRelic=null,pendingNode=null,message='';

function newRun(){run={hp:70,maxHp:70,gold:60,deck:[...STARTER_DECK],relics:[]};map=generateMap();floor=1;row=0;}
function top(){return `<div class="top"><span class="stat">❤️ HP <b>${run.hp}/${run.maxHp}</b></span><span class="stat">🏰 Floor <b>${floor}/3</b></span><span class="stat">💰 Gold <b>${run.gold}</b></span><span class="stat">🃏 Deck <b>${run.deck.length}</b></span><span class="stat">✨ Relics <b>${run.relics.map(id=>relicById(id).art).join(' ')||'none'}</b></span></div>`;}
function cardHtml(id,i,clickable=true){const c=byId(id);const dis=combat&&c.cost>combat.energy&&!combat.freeFirst;return `<div class="card ${c.rarity} ${dis?'disabled':''}" ${clickable?`onclick="play(${i})"`:''}><div class="cost">${combat?.freeFirst?0:c.cost}</div><div class="type">${c.rarity} · ${c.type}</div><h3>${c.name}</h3><div class="art">${c.art}</div><p>${c.text}</p><p class="muted">Playing this raises Water +1 🌊</p></div>`;}

function title(){app.innerHTML=`<div class="panel center"><div class="hero">🌊🃏🐋</div><h1>Flood Deck</h1><p class="sub"><b>Every card raises the water.</b></p><p class="big">A roguelike deckbuilder across 3 flooded floors.<br>30 cards · 12 relics · elites, shops, rests, events — and the Leviathan below.<br><br>🌊 <b>Core rule:</b> each card played raises Water 1 row. At Water 5, 10, 15… a <b>Flood Pulse</b> damages everyone. Some cards grow stronger as the water rises. Pump it down, or surf it.</p><button onclick="start()">▶ Start Run</button> <button class="ghost" onclick="how()">How to play</button><p class="muted">Draw 5 · 3 Energy · read enemy intent · pick 1 of 3 rewards · survive 3 floors.</p></div>`;}
window.how=()=>{message='Click a card to play it (it targets the first living enemy). Watch the red intent badge — that is exactly what the enemy will do. End Turn when out of energy. Choose your path on the map row by row.';title();app.querySelector('.panel').insertAdjacentHTML('beforeend',`<p class="big">${message}</p>`);};
window.start=()=>{newRun();showMap();};

function showMap(){const rows=map[floor-1];app.innerHTML=`${top()}<div class="panel"><h2>🗺️ Floor ${floor} — choose your path (row ${row+1} of 4)</h2><p class="muted">⚔️ Combat &nbsp; 💀 Elite (relic) &nbsp; 🔥 Rest &nbsp; 🛒 Shop &nbsp; ❓ Event &nbsp; 🐋 Boss</p>${rows.map((r,ri)=>`<h3>${ri===row?'➡️':'&nbsp;&nbsp;'} Row ${ri+1}</h3><div class="map">${r.map((n,i)=>`<div class="node ${n.done?'done':''}" ${ri===row?`onclick="choose(${i})"`:''}><div class="art">${n.art}</div><b>${n.label}</b><div class="muted">${n.done?'cleared':ri===row?'click to enter':'ahead'}</div></div>`).join('')}</div>`).join('')}</div>`;}
window.choose=i=>{pendingNode=map[floor-1][row][i];enterNode(pendingNode);};

function enterNode(n){
 if(n.type==='rest')return rest();
 if(n.type==='shop')return shop();
 if(n.type==='event')return eventRoom();
 let foes;
 if(n.type==='boss')foes=[makeEnemy(ENEMIES.boss)];
 else if(n.type==='elite')foes=[makeEnemy(ENEMIES.elite[Math.floor(Math.random()*ENEMIES.elite.length)],(floor-1)*8)];
 else{const pool=floor===1?ENEMIES.floor1:ENEMIES.floor2;foes=[makeEnemy(pool[Math.floor(Math.random()*pool.length)],(floor-1)*6)];if(Math.random()<.35&&floor>1)foes.push(makeEnemy(pool[Math.floor(Math.random()*pool.length)]));}
 combat=newCombat(run,foes);showCombat();
}
function showCombat(){
 const c=combat;
 const nextPulse=Math.ceil((c.water+1)/5)*5;
 const cardsToPulse=nextPulse-c.water;
 const pulseDamage=Math.floor(nextPulse/5)*2;
 const pulseWarn=cardsToPulse===1;
 const recentLog=c.log.slice(-3);
 app.innerHTML=`${top()}<div class="arena"><div class="water" style="height:${Math.min(85,c.water*6)}%"></div><div class="water-label" ${pulseWarn?'style="background:#7f1d1d;color:#fecaca;border:2px solid #ef4444"':''}>🌊 WATER ${c.water} — next Flood Pulse in ${cardsToPulse} card${cardsToPulse===1?'':'s'} (at Water ${nextPulse}, ${pulseDamage} dmg to everyone)${pulseWarn?' ⚠️ NEXT CARD FLOODS!':''}</div>
 <div class="foes">${c.enemies.map(e=>{const m=intentOf(e);return `<div class="foe ${e.boss?'boss':''}"><div class="art">${e.art}</div><h3>${e.name}</h3><div class="intent ${m.kind==='defend'?'def':m.kind==='buff'?'buff':''}">${e.hp>0?m.label:'💀 DEFEATED'}</div><div class="bar enemy"><i style="width:${Math.max(0,e.hp/e.maxHp*100)}%"></i></div><b>${Math.max(0,e.hp)}/${e.maxHp} HP</b> ${e.block?`🛡️${e.block}`:''} ${e.poison?`☠️${e.poison}`:''} ${e.vulnerable?`💔Vuln ${e.vulnerable}`:''} ${e.strength?`💪+${e.strength}`:''}</div>`;}).join('')}</div>
 <div style="position:relative;z-index:2;margin-top:18px" class="center"><span class="stat">🧑 You ❤️ ${run.hp}/${run.maxHp}</span> <span class="stat">🛡️ Block <b>${c.block}</b></span> <span class="stat">⚡ Energy <b>${c.energy}/3</b></span> <span class="stat">🔄 Turn <b>${c.turn}</b></span> <span class="stat">🃏 Draw ${c.drawPile.length} · Discard ${c.discard.length}</span></div>
 <div class="log" style="position:relative;z-index:2;margin:14px auto 4px;max-width:720px;text-align:left"><b>Last actions</b>${recentLog.map(l=>`<div>• ${l}</div>`).join('')||'<div>• —</div>'}</div></div>
 <div class="hand">${c.hand.map((id,i)=>cardHtml(id,i)).join('')||'<p class="muted">No cards in hand.</p>'}</div>
 <div class="center" style="margin:14px"><button onclick="end()">End Turn ⏭️</button></div>
 <div class="log">${c.log.slice(-7).map(l=>`<div>${l}</div>`).join('')}</div>`;
}
window.play=i=>{playCard(run,combat,i,0);afterCombatAction();};
window.end=()=>{endTurn(run,combat);afterCombatAction();};
function afterCombatAction(){
 if(combat.over==='lose')return gameOver(false);
 if(combat.over==='win'){
   if(run.relics.includes('sail'))run.hp=Math.min(run.maxHp,run.hp+4);
   let gold=18+floor*6+(pendingNode?.type==='elite'?35:0);if(run.relics.includes('coin'))gold=Math.round(gold*1.25);run.gold+=gold;
   if(pendingNode?.type==='boss')return gameOver(true);
   rewardCards=shuffle(rewardPool()).slice(0,3).map(c=>c.id);
   rewardRelic=(pendingNode?.type==='elite')?shuffle(RELICS.filter(r=>!run.relics.includes(r.id)))[0]:null;
   return showReward(gold);
 }
 showCombat();
}
function showReward(gold=24){
 app.innerHTML=`${top()}<div class="panel center"><h2>🏆 Victory! +${gold} gold</h2><p class="big">Choose <b>1 of 3 cards</b> to add to your deck${rewardRelic?` — and claim your elite relic`:''}:</p>
 ${rewardRelic?`<p class="big">${rewardRelic.art} <b>${rewardRelic.name}</b> — ${rewardRelic.text} <button onclick="takeRelic()">Claim Relic</button></p>`:''}
 <div class="hand">${rewardCards.map((id,i)=>{const c=byId(id);return `<div class="card ${c.rarity}" onclick="takeCard(${i})"><div class="cost">${c.cost}</div><div class="type">${c.rarity} · ${c.type}</div><h3>${c.name}</h3><div class="art">${c.art}</div><p>${c.text}</p></div>`;}).join('')}</div>
 <p><button class="ghost" onclick="skipReward()">Skip card</button></p></div>`;
}
window.takeRelic=()=>{if(rewardRelic){if(rewardRelic.id==='heart'){run.maxHp+=12;run.hp+=12;}run.relics.push(rewardRelic.id);rewardRelic=null;showReward(0);}};
window.takeCard=i=>{run.deck.push(rewardCards[i]);advance();};
window.skipReward=()=>advance();
function advance(){if(pendingNode)pendingNode.done=true;row++;if(row>=4){floor++;row=0;if(floor>3)return gameOver(true);}showMap();}

function rest(){app.innerHTML=`${top()}<div class="panel center"><div class="hero">🔥</div><h2>Rest Site</h2><p class="big">The water laps at the dock. Breathe.</p><button onclick="restHeal()">Heal 30% (${Math.floor(run.maxHp*.3)} HP)</button> <button class="ghost" onclick="restUpgrade()">Train: +6 Max HP</button></div>`;}
window.restHeal=()=>{run.hp=Math.min(run.maxHp,run.hp+Math.floor(run.maxHp*.3));advance();};
window.restUpgrade=()=>{run.maxHp+=6;run.hp+=6;advance();};
function shop(){const offers=shuffle(rewardPool()).slice(0,3);window._offers=offers;app.innerHTML=`${top()}<div class="panel"><h2>🛒 Drowned Market</h2><p class="muted">Cards 45 gold · Heal 20 for 30 gold · Relic 90 gold</p><div class="hand">${offers.map((c,i)=>`<div class="card ${c.rarity}" onclick="buyCard(${i})"><div class="cost">${c.cost}</div><h3>${c.name}</h3><div class="art">${c.art}</div><p>${c.text}</p><b>💰 45</b></div>`).join('')}</div><p class="center"><button onclick="buyHeal()">Heal 20 (30g)</button> <button onclick="buyRelic()">Random Relic (90g)</button> <button class="ghost" onclick="advance()">Leave</button></p></div>`;}
window.buyCard=i=>{if(run.gold>=45){run.gold-=45;run.deck.push(window._offers[i].id);}shop();};
window.buyHeal=()=>{if(run.gold>=30){run.gold-=30;run.hp=Math.min(run.maxHp,run.hp+20);}shop();};
window.buyRelic=()=>{const pool=RELICS.filter(r=>!run.relics.includes(r.id));if(run.gold>=90&&pool.length){run.gold-=90;const r=shuffle(pool)[0];if(r.id==='heart'){run.maxHp+=12;run.hp+=12;}run.relics.push(r.id);}shop();};
function eventRoom(){app.innerHTML=`${top()}<div class="panel center"><div class="hero">🫧</div><h2>Something glints below</h2><p class="big">A sealed chest sits under black water. Diving will hurt. Walking away is safe.</p><button onclick="dive()">Dive: lose 8 HP, gain a relic</button> <button class="ghost" onclick="advance()">Walk away (+15 gold)</button></div>`;window._walk=()=>{run.gold+=15;advance();};app.querySelectorAll('button')[1].onclick=window._walk;}
window.dive=()=>{run.hp-=8;const pool=RELICS.filter(r=>!run.relics.includes(r.id));if(pool.length)run.relics.push(shuffle(pool)[0].id);if(run.hp<=0)return gameOver(false);advance();};
function gameOver(win){app.innerHTML=`<div class="panel center"><div class="hero">${win?'🏆🌊':'💀🌊'}</div><h1>${win?'You Outran the Flood!':'The Water Took You'}</h1><p class="big">${win?'The Leviathan sinks. The deck stays dry. This time.':'Floor '+floor+' claims another deck.'}<br>Deck: ${run.deck.length} cards · Relics: ${run.relics.length} · Gold: ${run.gold}</p><button onclick="start()">↻ New Run</button> <button class="ghost" onclick="title2()">Title</button></div>`;}
window.title2=title;

// Deterministic screenshot scenes
function shotScene(){
 newRun();run.relics=['boots','hook','pearl'];run.gold=124;run.hp=58;
 if(shot==='map'){floor=2;map=sampleMap();row=1;showMap();return;}
 if(shot==='reward'){floor=1;rewardCards=['surge','whirlpool','ark'];rewardRelic=RELICS[0];showReward(42);return;}
 if(shot==='boss'){floor=3;pendingNode={type:'boss'};combat=newCombat(run,[makeEnemy(ENEMIES.boss)]);combat.water=9;combat.hand=['leviathan','surge','defend','floodgate','strike'];combat.energy=3;combat.log.push('🌊 Water 9 — one more card triggers a Flood Pulse!');showCombat();return;}
 // combat default
 pendingNode={type:'combat'};combat=newCombat(run,[makeEnemy(ENEMIES.floor2[2]),makeEnemy(ENEMIES.floor1[0])]);
 combat.water=7;combat.block=9;combat.hand=['surge','harpoon','current','leak','splash'];combat.energy=3;
 combat.enemies[0].hp=34;combat.enemies[0].poison=4;combat.log.push('🌊 Water 7 — Surge now deals 8+7. Flood Pulse at Water 10.');
 showCombat();
}
if(shot)shotScene();else title();
