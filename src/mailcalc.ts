// 两台设备各自排的「下一封主动来信」怎么并成一封
export type Next={at:number;text:string;img?:string;made?:number};
/** 取早的那封；一边没有就用另一边的（新设备接着原来的排，不另起一封把日子往后推）。
 *  done：已经送到或删掉的信的 id（主动来信的 id 是 'p'+时刻）；proAt：最后一次改「会不会主动写信」的时刻，在那之前排的不算 */
export function mergeNext(a:Next|undefined,b:Next|undefined,done:Set<string>,proAt:number):Next|undefined{
  return [a,b].filter((x):x is Next=>!!x&&!done.has('p'+x.at)&&(!proAt||(x.made??0)>=proAt-1000)).sort((x,y)=>x.at-y.at)[0];
}
