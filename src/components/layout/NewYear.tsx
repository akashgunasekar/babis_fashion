export function NewYear() {
  return (
    <div className="gala">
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
      <div className="gala-rain" aria-hidden="true">
        {Array.from({length:42}, (_, i) => (
          <i key={i} style={{left:(i*61.8%100)+"%", animationDelay:-(i*2.37%9)+"s", "--rest-position":(i*37%100)+"%", "--festive-duration":7+i%6+"s"} as React.CSSProperties}/>
        ))}
      </div>
    </div>
  );
}
