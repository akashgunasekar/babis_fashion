"use client";
import { Pause, Play } from "lucide-react";
import { useState } from "react";

export function NewYear() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="gala" data-paused={paused}>
      <div className="gala-sky" aria-hidden="true">
        {[12, 27, 73, 88].map((left, i) => (
          <svg key={left} viewBox="-50 -50 100 100" style={{left:left+"%", animationDelay: [-1,-3,-2,0][i]+"s"}}>
            {Array.from({length:32}, (_, j) => (
              <path key={j} transform={`rotate(${j*11.25})`} d={j%2 ? "M0 6v20m0 3v2" : "M0 9v29m0 4v3"} />
            ))}
          </svg>
        ))}
      </div>
      <span>Happy New Year <b>2027</b></span>
      <button type="button" aria-label={paused ? "Play festive effects" : "Pause festive effects"} onClick={()=>setPaused(!paused)}>
        {paused ? <Play size={14}/> : <Pause size={14}/>}
      </button>
      <div className="gala-rain" aria-hidden="true">
        {Array.from({length:42}, (_, i) => (
          <i key={i} style={{left:(i*61.8%100)+"%", animationDelay:-(i*2.37%9)+"s", animationDuration:7+i%6+"s"}}/>
        ))}
      </div>
    </div>
  );
}
