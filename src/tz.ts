// 他那边：他在哪座城市（钟点按那边算）、信和日期按哪种写法。两样都记在这个人自己身上，没设就和以前一模一样
import type {Persona} from './db';

export type City={id:string;name:string;land:string;tz:string;lang:string};
export const places:{area:string;list:City[]}[]=[
  {area:'欧洲',list:[
    {id:'london',name:'伦敦',land:'英国',tz:'Europe/London',lang:'英语'},
    {id:'edinburgh',name:'爱丁堡',land:'英国',tz:'Europe/London',lang:'英语'},
    {id:'dublin',name:'都柏林',land:'爱尔兰',tz:'Europe/Dublin',lang:'英语'},
    {id:'paris',name:'巴黎',land:'法国',tz:'Europe/Paris',lang:'法语'},
    {id:'berlin',name:'柏林',land:'德国',tz:'Europe/Berlin',lang:'德语'},
    {id:'vienna',name:'维也纳',land:'奥地利',tz:'Europe/Vienna',lang:'德语'},
    {id:'zurich',name:'苏黎世',land:'瑞士',tz:'Europe/Zurich',lang:'德语'},
    {id:'amsterdam',name:'阿姆斯特丹',land:'荷兰',tz:'Europe/Amsterdam',lang:'荷兰语'},
    {id:'rome',name:'罗马',land:'意大利',tz:'Europe/Rome',lang:'意大利语'},
    {id:'madrid',name:'马德里',land:'西班牙',tz:'Europe/Madrid',lang:'西班牙语'},
    {id:'stockholm',name:'斯德哥尔摩',land:'瑞典',tz:'Europe/Stockholm',lang:'瑞典语'},
    {id:'oslo',name:'奥斯陆',land:'挪威',tz:'Europe/Oslo',lang:'挪威语'},
    {id:'copenhagen',name:'哥本哈根',land:'丹麦',tz:'Europe/Copenhagen',lang:'丹麦语'},
    {id:'helsinki',name:'赫尔辛基',land:'芬兰',tz:'Europe/Helsinki',lang:'芬兰语'},
    {id:'athens',name:'雅典',land:'希腊',tz:'Europe/Athens',lang:'希腊语'},
    {id:'istanbul',name:'伊斯坦布尔',land:'土耳其',tz:'Europe/Istanbul',lang:'土耳其语'},
    {id:'moscow',name:'莫斯科',land:'俄罗斯',tz:'Europe/Moscow',lang:'俄语'},
  ]},
  {area:'美洲',list:[
    {id:'newyork',name:'纽约',land:'美国',tz:'America/New_York',lang:'英语'},
    {id:'chicago',name:'芝加哥',land:'美国',tz:'America/Chicago',lang:'英语'},
    {id:'denver',name:'丹佛',land:'美国',tz:'America/Denver',lang:'英语'},
    {id:'losangeles',name:'洛杉矶',land:'美国',tz:'America/Los_Angeles',lang:'英语'},
    {id:'toronto',name:'多伦多',land:'加拿大',tz:'America/Toronto',lang:'英语'},
    {id:'vancouver',name:'温哥华',land:'加拿大',tz:'America/Vancouver',lang:'英语'},
    {id:'mexico',name:'墨西哥城',land:'墨西哥',tz:'America/Mexico_City',lang:'西班牙语'},
    {id:'saopaulo',name:'圣保罗',land:'巴西',tz:'America/Sao_Paulo',lang:'葡萄牙语'},
    {id:'buenosaires',name:'布宜诺斯艾利斯',land:'阿根廷',tz:'America/Argentina/Buenos_Aires',lang:'西班牙语'},
  ]},
  {area:'亚洲和大洋洲',list:[
    {id:'beijing',name:'北京',land:'中国',tz:'Asia/Shanghai',lang:'中文'},
    {id:'hongkong',name:'香港',land:'中国',tz:'Asia/Hong_Kong',lang:'中文'},
    {id:'taipei',name:'台北',land:'中国',tz:'Asia/Taipei',lang:'中文'},
    {id:'tokyo',name:'东京',land:'日本',tz:'Asia/Tokyo',lang:'日语'},
    {id:'seoul',name:'首尔',land:'韩国',tz:'Asia/Seoul',lang:'韩语'},
    {id:'singapore',name:'新加坡',land:'新加坡',tz:'Asia/Singapore',lang:'英语'},
    {id:'bangkok',name:'曼谷',land:'泰国',tz:'Asia/Bangkok',lang:'泰语'},
    {id:'delhi',name:'新德里',land:'印度',tz:'Asia/Kolkata',lang:'印地语和英语'},
    {id:'dubai',name:'迪拜',land:'阿联酋',tz:'Asia/Dubai',lang:'阿拉伯语'},
    {id:'sydney',name:'悉尼',land:'澳大利亚',tz:'Australia/Sydney',lang:'英语'},
    {id:'auckland',name:'奥克兰',land:'新西兰',tz:'Pacific/Auckland',lang:'英语'},
  ]},
];
const byId=new Map(places.flatMap(g=>g.list).map(c=>[c.id,c] as const));
/** 信和日期的写法：gb 是 22 December 2026，us 是 December 22, 2026；没设就是中文 */
export const styles:{id:''|'gb'|'us';name:string}[]=[{id:'',name:'中文'},{id:'gb',name:'22 December'},{id:'us',name:'December 22'}];

type Who=Pick<Persona,'city'|'loc'>;
const fmts=new Map<string,Intl.DateTimeFormat|null>();
const fmt=(tz:string)=>{
  let f=fmts.get(tz);
  if(f===undefined){try{f=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hourCycle:'h23',hour:'2-digit',minute:'2-digit'});}catch{f=null;}fmts.set(tz,f);}   // 这台设备不认这个时区：当作没设
  return f;
};
/** 他在的城市（设了、而且这台设备算得出那边的钟点才有） */
export const cityOf=(p:Who):City|undefined=>{const c=p.city?byId.get(p.city):undefined;return c&&fmt(c.tz)?c:undefined;};
const hm=(p:Who,t:number)=>{
  const c=cityOf(p);
  if(!c){const d=new Date(t);return {h:d.getHours(),m:d.getMinutes()};}
  let h=0,m=0;for(const x of fmt(c.tz)!.formatToParts(t)){if(x.type==='hour')h=Number(x.value)%24;else if(x.type==='minute')m=Number(x.value);}
  return {h,m};
};
/** 这一刻他那边是几点（0–23）。没设城市就是这台设备的钟点 */
export const hourOf=(p:Who,t:number)=>hm(p,t).h;
/** 他那边下一个整点是什么时候 */
export const nextHour=(p:Who,t:number)=>{
  if(!cityOf(p)){const d=new Date(t);d.setMinutes(0,0,0);d.setHours(d.getHours()+1);return d.getTime();}
  return Math.floor(t/60000)*60000+(60-hm(p,t).m)*60000;
};
/** 聊天页顶上那一小行：9:12 am。没设城市就没有 */
export const clock=(p:Who,t=Date.now())=>{if(!cityOf(p))return '';const {h,m}=hm(p,t);return `${h%12||12}:${String(m).padStart(2,'0')} ${h<12?'am':'pm'}`;};

const MON=['January','February','March','April','May','June','July','August','September','October','November','December'],WD=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const en=(loc:'gb'|'us',y:number,m:number,d:number,wd?:number)=>{const day=loc==='gb'?`${d} ${MON[m-1]} ${y}`:`${MON[m-1]} ${d}, ${y}`;return wd===undefined?day:`${WD[wd].slice(0,3)}, ${day}`;};
/** 他那边的年月日（信是按他那边的日子落款的） */
const ymdAt=(p:Who,t:number)=>{
  const c=cityOf(p);
  if(c){try{const o:Record<string,number>={};for(const x of new Intl.DateTimeFormat('en-GB',{timeZone:c.tz,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(t))if(x.type!=='literal')o[x.type]=Number(x.value);if(o.year&&o.month&&o.day)return {y:o.year,m:o.month,d:o.day};}catch{/* 用本机的 */}}
  const d=new Date(t);return {y:d.getFullYear(),m:d.getMonth()+1,d:d.getDate()};
};
/** 信纸上的日期。没设写法就返回空，照原来的中文写 */
export const letterDate=(p:Who,t:number)=>{if(!p.loc)return '';const {y,m,d}=ymdAt(p,t);return en(p.loc,y,m,d);};
/** 邮戳上的月日：22/12 或 12/22 */
export const stampDate=(p:Who,t:number)=>{if(!p.loc)return '';const {m,d}=ymdAt(p,t),two=(n:number)=>String(n).padStart(2,'0');return p.loc==='gb'?`${two(d)}/${two(m)}`:`${two(m)}/${two(d)}`;};
/** 纪念日卡片上的一个日子（YYYY-MM-DD）。week：前面带上周几 */
export const dayText=(p:Who,s:string,week=false)=>{if(!p.loc)return '';const [y,m,d]=s.split('-').map(Number);return en(p.loc,y,m,d,week?new Date(s+'T00:00:00').getDay():undefined);};
/** 每年的那一天：22 December / December 22 */
export const monthDayText=(p:Who,s:string)=>{if(!p.loc)return '';const [,m,d]=s.split('-').map(Number);return p.loc==='gb'?`${d} ${MON[m-1]}`:`${MON[m-1]} ${d}`;};
/** 给 AI 的指令里的一句：他在哪儿、那边说什么话。在中文的地方或者没设城市就没有 */
export const aboutPlace=(p:Who)=>{const c=cityOf(p);return c&&c.lang!=='中文'?`他在${c.land}${c.name}，母语是${c.lang}：解读照样用中文写，但他的措辞和生活习惯要像那边的人，不要写成中国人的口吻。`:'';};
