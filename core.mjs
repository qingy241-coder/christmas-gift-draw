export const sample = ['德芙礼盒', '围巾', '圣诞香薰蜡烛', '德芙礼盒', '曲奇饼礼盒'];
export function createGame(names) {
  return {names:[...names], drawn:[]};
}
export function validGame(s) {
  return s && Array.isArray(s.names) && s.names.length>=1 && s.names.length<=60
   && s.names.every(n=>typeof n==='string'&&n.trim()&&[...n].length<=60)
   && Array.isArray(s.drawn) && s.drawn.every(i=>Number.isInteger(i)&&i>=0&&i<s.names.length)
   && new Set(s.drawn).size===s.drawn.length;
}
export function randomIndex(size) {
  const max=0x100000000, cap=max-max%size, bytes=new Uint32Array(1);
  do { crypto.getRandomValues(bytes); } while(bytes[0]>=cap);
  return bytes[0]%size;
}
export function drawOne(s, rng=randomIndex) {
  const done=new Set(s.drawn);
  const pool=s.names.map((_, i)=>i).filter(i=>!done.has(i));
  if(!pool.length)return null;
  const i=pool[rng(pool.length)];
  if(i===undefined)throw new Error('无效抽取结果');
  s.drawn.push(i);
  return s.names[i];
}
