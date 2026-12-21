import { useId } from 'react'

const hinges = [4500,4300,5600,5800,5400]
const small = [7000,1700,1600,1400]
const triples = [9200,2600,9400]
const blue = '#167994'
const dark = '#263b45'

function Arrow({ x, y, direction }) {
  return <path transform={`translate(${x} ${y}) scale(${direction} 1)`} d="M-23 0H23M15 -6L23 0 15 6" stroke={blue} strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
}

function configuration(n) {
  if (hinges.includes(n)) return 'כנף אחת על ציר'
  return triples.includes(n) ? 'שלוש כנפיים בהזזה' : 'שתי כנפיים בהזזה'
}

export function Configuration({ n }) { return configuration(n) }

export default function Opening({ n, tall = false, decorative = false, frontOnly = false }) {
  const pivot = hinges.includes(n)
  const grid = [4300,1700,7300].includes(n)
  const thin = [1400,5400,7400,9400].includes(n)
  const count = pivot ? 1 : triples.includes(n) ? 3 : 2
  const width = pivot ? (tall ? 126 : 165) : small.includes(n) && !tall ? 316 : count === 3 ? 432 : 390
  const height = !tall && (small.includes(n) || pivot) ? 158 : 216
  const x = (500-width)/2, y = 130-height/2
  const span = width/count, edge = thin ? 4 : grid ? 6 : 8
  const parts = Array.from({length:count},(_,i)=>i)
  const glass = 'pane-' + useId()
  return <svg viewBox={frontOnly ? "0 7 500 247" : "0 0 500 366"} role={decorative ? undefined : "img"} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : `סדרה ${n}, חזית ומבט על: ${configuration(n)}`} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={glass} x1="0" y1="0" x2=".96" y2="1">
        <stop stopColor="#c7dde3"/><stop offset=".48" stopColor="#f6fbfc"/><stop offset=".49" stopColor="#e4f0f3"/><stop offset="1" stopColor="#c4dbe1"/>
      </linearGradient>
    </defs>
    <g stroke="#98b0b8" strokeWidth=".8" fill="none">
      <path d={`M${x-18} ${y}h${width+36} M${x-18} ${y+height}h${width+36} M${x} ${y-12}v${height+24} M${x+width} ${y-12}v${height+24}`}/>
      <path strokeDasharray="3 5" d={`M${x} ${y+height}V352 M${x+width} ${y+height}V352`}/>
    </g>
    <g transform={`translate(${x} ${y})`}>
      <rect x="-3" y="-3" width={width+6} height={height+6} fill={dark}/>
      {parts.map(i=><g key={i} transform={`translate(${span*i} 0)`}>
        <rect width={span} height={height} fill="#3f535d" stroke="#142832" strokeWidth="2"/>
        <rect x="2" y="2" width={span-4} height={height-4} fill="none" stroke="#93a6ad" strokeWidth=".8"/>
        <rect x={edge} y={edge} width={span-edge*2} height={height-edge*2} fill={`url(#${glass})`} stroke={dark}/>
        {grid && <path d={`M0 ${height*.29}h${span}M0 ${height*.71}h${span}`} stroke={dark} strokeWidth="3"/>}
        {pivot ? <path d={`M${edge} ${edge}L${span-edge} ${height/2} ${edge} ${height-edge}`} stroke={blue} strokeWidth="1.7" strokeDasharray="6 5" fill="none"/> : <Arrow x={span/2} y={height/2} direction={i===count-1?-1:1}/>}
        <rect x={i===0&&!pivot?2:span-6} y={height/2-12} width="4" height="24" rx="2" fill="#142731" stroke="#b7c7ca" strokeWidth=".8"/>
      </g>)}
    </g>
    <path d="M22 266H478" stroke="#c7d6da"/>
    {[x-24,x+width].map(left=><g key={left} transform={`translate(${left} 311)`} stroke="#7f979f"><rect width="24" height="22" fill="#dce5e7"/><path d="M0 11L11 0M0 22L22 0M11 22L24 9"/></g>)}
    {pivot ? <g transform={`translate(${x} 281) scale(${width/140} 1)`}>
      <g transform="translate(0 41)">
        <path d="M0 0H140" stroke="#a1b4bb" strokeWidth="3"/>
        <path d="M0 0H140 M140 0A140 140 0 0 1 135.23 36.23" fill="none" stroke={blue} strokeWidth="1.6" strokeDasharray="4 3"/>
        <path d="M0 0l135.23 36.23" stroke={dark} strokeWidth="6"/><circle r="4" fill={blue}/>
      </g>
    </g> : <g transform={`translate(${x} ${322-6*(count-1)})`}>
      {parts.map(i=><g key={i} transform={`translate(0 ${12*i})`}>
        <path d={`M0 0H${width}`} stroke="#92aab1"/>
        <rect x={i*span-1} y="-3" width={span+2} height="6" fill={dark}/>
        <path d={`M${i*span+6} 0h${span-12}`} stroke="#d7edf2" strokeWidth="2"/>
        <Arrow x={span*(i+.5)} y={i===count-1?16:-16} direction={i===count-1?-1:1}/>
      </g>)}
    </g>}
  </svg>
}
