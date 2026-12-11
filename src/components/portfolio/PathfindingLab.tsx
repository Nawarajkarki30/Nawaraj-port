import { useMemo, useState } from 'react';
const ROWS=7, COLS=10, START=10, END=59;
const INITIAL=[13,23,33,43,53,35,36,37,27,17];
export function shortestPath(blocked: readonly number[]): {path:number[];visited:number[]} {
  const walls=new Set(blocked), queue=[START], prev=new Map<number,number>([[START,-1]]);
  for(let i=0;i<queue.length;i++){
    const n=queue[i]; if(n===END)break;
    const row=Math.floor(n/COLS), col=n%COLS;
    const adjacent=[row>0?n-COLS:-1,row<ROWS-1?n+COLS:-1,col>0?n-1:-1,col<COLS-1?n+1:-1];
    for(const next of adjacent)if(next>=0&&!walls.has(next)&&!prev.has(next)){prev.set(next,n);queue.push(next);}
  }
  const path:number[]=[];
  if(prev.has(END)){for(let n=END;n!==-1;n=prev.get(n)??-1)path.push(n);path.reverse();}
  return {path,visited:queue};
}
export function PathfindingLab(){
  const [walls,setWalls]=useState<number[]>(INITIAL);
  const result=useMemo(()=>shortestPath(walls),[walls]);
  const route=new Set(result.path), explored=new Set(result.visited), blocked=new Set(walls);
  return <section className="path-lab" aria-label="Interactive shortest path experiment">
    <div className="demo-top mono"><span>EXPERIMENT 02</span><span>BREADTH-FIRST SEARCH</span></div>
    <h3>Find a way through.</h3><p>Tap a cell to add or remove a wall. The shortest route is recalculated instantly.</p>
    <div className="path-board" role="group" aria-label="Editable route grid">{Array.from({length:ROWS*COLS},(_,i)=>{
      const fixed=i===START||i===END;
      return <button key={i} type="button" disabled={fixed} aria-label={i===START?'Start':i===END?'Destination':'Row '+(Math.floor(i/COLS)+1)+', column '+(i%COLS+1)+(blocked.has(i)?', wall':', open')} aria-pressed={!fixed?blocked.has(i):undefined} className={i===START||i===END?'endpoint':blocked.has(i)?'wall':route.has(i)?'route':explored.has(i)?'explored':''} onClick={()=>setWalls(w=>w.includes(i)?w.filter(n=>n!==i):[...w,i])}>{i===START?'S':i===END?'E':route.has(i)?'·':''}</button>;
    })}</div>
    <div className="path-legend mono"><span><i className="route-key"/>Shortest route</span><span><i className="wall-key"/>Wall</span><span><i className="explored-key"/>Explored</span></div>
    <p role="status" className="path-result">{result.path.length? (result.path.length-1)+' steps · '+result.visited.length+' cells discovered':'No route exists. Remove a wall to reconnect the grid.'}</p>
    <div className="demo-actions"><button onClick={()=>setWalls([...INITIAL])}>Reset maze</button><button onClick={()=>setWalls([])}>Clear walls</button></div>
    <p className="demo-disclaimer">Local algorithm demonstration · Unweighted four-direction grid.</p>
  </section>;
}
