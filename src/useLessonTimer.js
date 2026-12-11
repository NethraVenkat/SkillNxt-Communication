import {useEffect,useRef,useState} from 'react';
import {lessons} from './content';
const key='hook-studio-timers-v1';
function read(){try{const v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'?v:{}}catch{return {}}}
export function useLessonTimer(step){
 const saved=useRef(read()),last=useRef(Date.now());
 const duration=(lessons[step]?.time||3)*60;
 const restore=i=>{const d=(lessons[i]?.time||3)*60;return Number.isFinite(saved.current[i])?Math.max(0,Math.min(d,saved.current[i])):d};
 const [clock,setClock]=useState(()=>({step,value:restore(step)}));
 const timer=clock.step===step?clock.value:restore(step);
 const [running,setRunning]=useState(false);
 useEffect(()=>{setRunning(false);setClock({step,value:restore(step)})},[step]);
 useEffect(()=>{if(clock.step!==step)return;saved.current[step]=timer;try{localStorage.setItem(key,JSON.stringify(saved.current))}catch{}},[timer,step,clock]);
 useEffect(()=>{if(!running)return;last.current=Date.now();const id=setInterval(()=>{const now=Date.now();const elapsed=Math.floor((now-last.current)/1000);if(elapsed>0){last.current+=elapsed*1000;setClock(c=>({...c,value:Math.max(0,c.value-elapsed)}))}},250);return()=>clearInterval(id)},[running]);
 useEffect(()=>{if(timer===0)setRunning(false)},[timer]);
 const resetTimer=()=>{setRunning(false);setClock({step,value:duration})};
 const clearTimers=()=>{saved.current={};try{localStorage.removeItem(key)}catch{}setRunning(false);setClock({step:-1,value:180})};
 return {timer,running,setRunning,resetTimer,clearTimers};
}
