import React from 'react';
import {Check,Volume2} from 'lucide-react';
import StorySprite from './StorySprite';
const openings=['Today I’m going to talk about my schoolbag.','My schoolbag has been keeping a secret since Monday.'];
export default function OpeningComparison({vote,onVote,onSpeak,definition,onDefinition}){
 return <>
  <div className="comparison-stage">{openings.map((line,i)=><div key={line} className={`choice-card opening-choice opening-${i} ${vote===i?'selected':''}`}><span className="mini-label">Opening {i?'B':'A'}</span><blockquote>“{line}”</blockquote><div className="opening-actions"><button className="secondary" aria-pressed={vote===i} onClick={()=>onVote(i)}>{vote===i&&<Check size={18}/>}I’d keep listening</button><button className="icon-btn" aria-label="Hear this opening" onClick={()=>onSpeak(line)}><Volume2 size={18}/></button></div></div>)}<div className="comparison-character" aria-hidden="true"><StorySprite name="bag"/></div></div>
  <p className="question comparison-question">Which talk would you keep listening to?</p>
  {vote!==null&&<div className="response"><strong>What do you hope the speaker says next?</strong><p>Tell your partner why you chose this opening.</p></div>}
  <button className="text-button" onClick={onDefinition}>What is a hook?</button>
  {definition&&<div className="definition">A hook is an opening that makes your audience want to hear what comes next.</div>}
 </>
}
