import {topics} from './content.js';
export const emptySheet=()=>({topic:topics[0],custom:'',hooks:['',''],chosen:null});
export const initial={step:-1,lastStep:0,mode:'classroom',...emptySheet(),sheets:[emptySheet(),emptySheet()],learner:0,pencil:['',''],vote:null,revealed:false,cards:[],detective:0,solved:[],feedback:'',partner:0,showHooks:false,finished:false,motion:true};
const text=v=>typeof v==='string'?v:'';
export function cleanSheet(value={}){const v=value&&typeof value==='object'?value:{};const hooks=[text(v.hooks?.[0]).slice(0,700),text(v.hooks?.[1]).slice(0,700)];return {topic:topics.includes(v.topic)?v.topic:topics[0],custom:text(v.custom).slice(0,150),hooks,chosen:[0,1].includes(v.chosen)&&hooks[v.chosen].trim()?v.chosen:null}}
export function normalizeSession(value){
 const v=value&&typeof value==='object'?value:{};
 const cards=Array.isArray(v.cards)?v.cards:[],solved=Array.isArray(v.solved)?v.solved:[];
 return {...initial,...cleanSheet(v),step:Number.isInteger(v.step)&&v.step>=-1&&v.step<8?v.step:-1,lastStep:Number.isInteger(v.lastStep)&&v.lastStep>=0&&v.lastStep<8?v.lastStep:0,mode:v.mode==='pair'?'pair':'classroom',learner:v.learner===1?1:0,sheets:[cleanSheet(v.sheets?.[0]),cleanSheet(v.sheets?.[1])],pencil:[text(v.pencil?.[0]),text(v.pencil?.[1])],vote:[0,1].includes(v.vote)?v.vote:null,revealed:v.revealed===true,cards:[0,1,2].filter(i=>cards.includes(i)),detective:[0,1,2].includes(v.detective)?v.detective:0,solved:[0,1,2].filter(i=>solved.includes(i)),feedback:text(v.feedback),partner:[0,1,2].includes(v.partner)?v.partner:0,finished:v.finished===true,motion:v.motion!==false};
}
export function readSave(){try{return normalizeSession(JSON.parse(localStorage.getItem('hook-studio-v1')||'{}'))}catch{return normalizeSession({})}}
export function switchLearner(state,learner){if(learner===state.learner)return state;const sheets=[...state.sheets];sheets[state.learner]=cleanSheet(state);return {...state,...cleanSheet(sheets[learner]),sheets,learner,partner:state.step===6&&state.partner<2?learner:state.partner,showHooks:false,finished:false}}
export function sheetChecks(state){const hooks=state.hooks.map(h=>h.trim());return {different:hooks.every(Boolean)&&hooks[0].toLowerCase()!==hooks[1].toLowerCase(),topic:!!(state.topic==='My own idea'?state.custom.trim():state.topic),star:[0,1].includes(state.chosen)&&!!hooks[state.chosen]}}
