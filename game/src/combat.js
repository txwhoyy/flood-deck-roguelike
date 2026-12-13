import {byId} from './cards.js';
import {intentOf} from './enemies.js';
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
export function newCombat(run,enemies){
 const c={enemies,drawPile:shuffle(run.deck),hand:[],discard:[],energy:3,turn:1,water:0,block:0,strength:0,weak:0,vulnerable:0,log:[],over:false,freeFirst:run.relics.includes('bottle')};
 if(run.relics.includes('boots'))c.block+=6;
 if(run.relics.includes('fang'))c.strength+=1;
 if(run.relics.includes('lantern'))c.energy+=1;
 draw(c,5+(run.relics.includes('compass')?1:0));
 c.log.push('Combat begins. Every card you play raises the Water by 1 row.');
 return c;
}
export function draw(c,n){for(let i=0;i<n;i++){if(!c.drawPile.length){c.drawPile=shuffle(c.discard);c.discard=[];}if(c.drawPile.length)c.hand.push(c.drawPile.pop());}}
function hurtEnemy(run,c,e,amount){
 let dmg=amount+(run.relics.includes('hook')?1:0)+c.strength;
 if(e.vulnerable>0)dmg=Math.floor(dmg*1.5);
 const blocked=Math.min(e.block,dmg);e.block-=blocked;dmg-=blocked;e.hp-=dmg;
 c.log.push(`${e.name} takes ${dmg} damage.`);
}
function hurtPlayer(run,c,amount,source=''){
 const blocked=Math.min(c.block,amount);c.block-=blocked;const dmg=amount-blocked;run.hp-=dmg;
 c.log.push(`You take ${dmg} damage${source?' from '+source:''}.`);
}
export function playCard(run,c,index,targetIdx=0){
 const id=c.hand[index],card=byId(id);if(!card)return false;
 const cost=c.freeFirst?0:card.cost;
 if(c.energy<cost){c.log.push('Not enough Energy.');return false;}
 c.energy-=cost;c.freeFirst=false;c.hand.splice(index,1);c.discard.push(id);
 const alive=c.enemies.filter(e=>e.hp>0);
 const target=c.enemies[targetIdx]?.hp>0?c.enemies[targetIdx]:alive[0];
 // CORE MECHANIC: every card raises water
 c.water+=1+(card.raiseWater||0); if(card.lowerWater)c.water=Math.max(0,c.water-card.lowerWater);
 c.log.push(`▶ ${card.name} — Water rises to ${c.water}.`);
 if(c.water%5===0){
   let flood=Math.floor(c.water/5)*2;
   c.log.push(`🌊 FLOOD PULSE at Water ${c.water}: everyone takes ${flood} unblockable-ish damage!`);
   alive.forEach(e=>e.hp-=flood);
   hurtPlayer(run,c,run.relics.includes('pearl')?Math.ceil(flood/2):flood,'the flood');
   if(run.relics.includes('anchor')){c.block+=3;c.log.push('⚓ Tiny Anchor: +3 Block.');}
 }
 const waterBonus=card.waterDamage?c.water:0;
 const bonus=(card.bonusAtWater&&c.water>=card.bonusAtWater)?card.bonusDamage:0;
 if(card.damage&&target)for(let h=0;h<(card.hits||1);h++)hurtEnemy(run,c,target,card.damage+waterBonus+bonus);
 if(card.damageAll)alive.forEach(e=>hurtEnemy(run,c,e,card.damageAll+waterBonus));
 if(card.block)c.block+=card.block;
 if(card.draw)draw(c,card.draw);
 if(card.energy)c.energy+=card.energy;
 if(card.heal)run.hp=Math.min(run.maxHp,run.hp+card.heal);
 if(card.gold)run.gold+=card.gold;
 if(card.strength)c.strength+=card.strength;
 if(target&&card.poison)target.poison+=card.poison;
 if(target&&card.vulnerable)target.vulnerable+=card.vulnerable;
 if(target&&card.weak)target.weak+=card.weak;
 if(card.vulnerableAll)alive.forEach(e=>e.vulnerable+=card.vulnerableAll);
 checkEnd(run,c);return true;
}
export function endTurn(run,c){
 c.discard.push(...c.hand);c.hand=[];
 for(const e of c.enemies){
  if(e.hp<=0)continue;
  if(e.poison>0){e.hp-=e.poison;c.log.push(`☠️ ${e.name} takes ${e.poison} poison.`);e.poison--;}
  if(e.hp<=0)continue;
  const m=intentOf(e);e.turn++;e.block=0;
  if(m.kind==='attack'){let d=m.damage+e.strength;if(e.weak>0)d=Math.floor(d*.75);if(c.vulnerable>0)d=Math.floor(d*1.5);for(let h=0;h<(m.hits||1);h++)hurtPlayer(run,c,d,e.name);}
  if(m.kind==='defend'){e.block+=m.block;c.log.push(`${e.name} gains ${m.block} Block.`);}
  if(m.kind==='buff'){e.strength+=m.strength;c.log.push(`${e.name} gains ${m.strength} Strength.`);}
  if(m.kind==='debuff'){if(m.weak)c.weak+=m.weak;if(m.vulnerable)c.vulnerable+=m.vulnerable;c.log.push(`${e.name} debuffs you.`);}
  if(e.vulnerable>0)e.vulnerable--; if(e.weak>0)e.weak--;
 }
 if(c.vulnerable>0)c.vulnerable--; if(c.weak>0)c.weak--;
 c.turn++;c.block=0;c.energy=3+((run.relics.includes('bell')&&c.water>=10)?1:0);
 draw(c,5);checkEnd(run,c);
}
function checkEnd(run,c){
 if(run.hp<=0){run.hp=0;c.over='lose';}
 else if(c.enemies.every(e=>e.hp<=0))c.over='win';
}
