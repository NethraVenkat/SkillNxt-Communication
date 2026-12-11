import React from 'react';
import {Play,Clock,Users,UserRound,Layers,MicOff} from 'lucide-react';
import StorySprite from './StorySprite';
export default function Welcome({mode,lastStep,onMode,onStart}){
 return <main id="main-content" className="welcome approved-welcome">
  <h1>Make them lean in.</h1>
  <div className="welcome-presentation">
   <div className="welcome-message">
    <div className="welcome-parchment"><p>A question. A sound. A surprising thought.</p><p>Discover how a little opening can start a whole lot of curiosity.</p></div>
    <div className="welcome-modes" aria-label="Presentation mode"><button aria-pressed={mode==='classroom'} className={mode==='classroom'?'selected':''} onClick={()=>onMode('classroom')}><Users size={25}/>Classroom</button><button aria-pressed={mode==='pair'} className={mode==='pair'?'selected':''} onClick={()=>onMode('pair')}><UserRound size={25}/>Pair practice</button></div>
    <button className="primary start-button" onClick={onStart}><Play size={20} fill="currentColor"/>{lastStep>0?'Resume my journey':'Let’s make an entrance'}</button>
    <div className="welcome-details"><span><Clock size={21}/>33 minutes</span><span><Layers size={21}/>8 playful activities</span><span><MicOff size={21}/>No microphone needed</span></div>
   </div>
   <div className="welcome-character"><div className="welcome-whisper">Psst!<br/>Down here!</div><StorySprite name="bag" className="welcome-bag" label="An expressive green schoolbag with a water bottle in its front pocket"/></div>
  </div>
  <div className="welcome-signoff">Listen. Imagine. Speak.</div>
 </main>
}
