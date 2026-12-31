"use client";
import { Pause, Play } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

export function NewYear() {
  const reduced = useSyncExternalStore(subscribeMotion,
    () => window.matchMedia(motionQuery).matches, () => false);
  const [override, setOverride] = useState<boolean>();
  const paused = override ?? reduced;
  return (
    <div className="gala" data-paused={paused} data-play={override === false}>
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
      <button type="button" aria-label={paused ? "Play festive effects" : "Pause festive effects"} onClick={()=>setOverride(!paused)}>
        {paused ? <Play size={14}/> : <Pause size={14}/>}
      </button>
      <div className="gala-rain" aria-hidden="true">
        {Array.from({length:42}, (_, i) => (
          <i key={i} style={{left:(i*61.8%100)+"%", animationDelay:-(i*2.37%9)+"s", "--festive-duration":7+i%6+"s"} as React.CSSProperties}/>
        ))}
      </div>
    </div>
  );
}
