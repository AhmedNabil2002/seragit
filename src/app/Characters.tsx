import type { CSSProperties } from 'react'
import type { Engineer } from './engineers'
import { frames } from './frames'
import '../styles/characters.css'

export type EngineerId = Engineer['id']
export type Pose = 'stand' | 'coding' | 'swing' | 'falling' | 'stomp' | 'idea' | 'server'
export type Mood = 'happy' | 'focused' | 'idea' | 'shocked' | 'sleep'
type Actor = EngineerId | 'kid'

// Suit, lapel, tie, complexion, build, head size and height are independent.
const wardrobe = {
  basmala: ['#302f43','#56516b','#e9b970','#df956c',.93,108,1],
  manager: ['#232c40','#43536a','#69cfc4','#dc9565',1.15,116,1],
  atef:    ['#26354f','#42597a','#1edaC6','#cc8255',1,119,1],
  kid:     ['#2b4365','#48688b','#28e3ce','#db9163',.93,143,.89],
  amr:     ['#383a50','#53586e','#f29954','#d18b59',1.22,113,1],
  fares:   ['#1c4259','#37617a','#57d3ff','#c7784d',1.4,119,1],
  ibrahim: ['#323643','#555869','#df6e62','#d69063',1,108,1],
  nabil:   ['#263751','#425b7b','#51bed6','#df9566',.96,105,1],
  mosalam: ['#1b4247','#376066','#42f1ce','#d68e65',.98,111,1],
  seif:    ['#303748','#495771','#ffc65e','#df986c',1.09,115,.93],
} as const

// The atlas stores four drawings. Keep each chin attached to the collar, even
// as the silhouette changes from smiling to looking down, yelling or blinking.
export function Face({ id, mood }: { id: Actor; mood: Mood }) {
  const height = wardrobe[id][5] * (id === 'kid' ? 1 : 1.12)
  const frame = (i: 0 | 1 | 2 | 3) => {
    const [x,y,w,h] = frames[id][i]
    const width = height * w / h
    return <svg x={110-width/2} y={119-height} width={width} height={height}
      viewBox={[x,y,w,h].join(' ')} overflow="hidden">
      <image href={'/cast/' + id + '.webp'} width={frames[id][4][0]} height={frames[id][4][1]} />
    </svg>
  }
  if (mood === 'sleep') return frame(3)
  if (mood === 'shocked') return frame(2)
  return <g className="toon-face">
    <g className="toon-awake">{frame(mood === 'focused' ? 1 : 0)}</g>
    <g className="toon-blink">{frame(3)}</g>
  </g>
}

function Blazer() {
  return <>
    <path fill="var(--jacket)" d="M90 124 63 135Q55 137 58 155L68 191 55 258Q83 266 108 255L114 237 121 256Q140 262 165 255L152 192 163 149Q165 139 156 136L127 124Z"/>
    <path fill="#14172c" stroke="none" d="m61 153 25 51-13 8 31 12-16 33-30-1 12-64ZM152 178l-1 30 9 45-11 2-14-46 13 2Z"/>
    <path fill="#f9e9d8" d="M86 128 130 125 111 196Z"/>
    <path fill="var(--lapel)" d="M91 124 73 142 84 146 78 154 112 204ZM130 125 149 143 137 147 144 153 107 207Z"/>
    <path fill="none" strokeWidth="1.6" d="m70 222 18 3m44 0 17-4m-39-17 3 33"/>
    <circle cx="110" cy="207" r="3.3" fill="var(--tie)" strokeWidth="1.5"/>
    <circle cx="111" cy="222" r="3.3" fill="var(--tie)" strokeWidth="1.5"/>
    <path fill="#633728" d="M82 98Q93 116 139 94L134 119Q116 148 58 137L84 120Z"/>
    <path fill="#3d1f1b" stroke="none" d="M84 111Q106 126 134 109L131 118Q108 132 82 134L62 136 94 125Z"/>
    <path fill="none" stroke="#ad7459" strokeWidth="2" d="M75 133Q112 133 130 116"/>
  </>
}

function Suit() {
  return <>
    <path fill="var(--jacket)" d="M95 124 62 136Q55 138 58 156L64 194 60 239Q84 248 103 241L110 228 119 241Q138 246 160 239L155 190 162 144Q162 138 155 135L126 124Z"/>
    <path fill="#0b1125" opacity=".45" stroke="none" d="M62 148 82 199 73 218 105 209 92 243 61 239 64 192ZM148 163 155 182 155 197 159 238 129 243 148 227 133 209 147 214Z"/>
    <path fill="var(--skin)" d="m98 102-2 26 14 9 14-10-2-25Z"/>
    <path fill="#743723" opacity=".56" stroke="none" d="M98 106v15l24 6v-20Z"/>
    <path fill="#f8faff" d="m89 132 6-10 15 10 14-10 8 11-22 72Z"/>
    <path fill="var(--tie)" strokeWidth="2" d="m102 137 8-5 8 6-5 8 6 48-9 12-9-13 6-47Z"/>
    <path fill="none" strokeWidth="1.5" d="m96 126 3 18 11-12 11 12 3-19m-16 21h5"/>
    <path fill="var(--lapel)" d="m93 124-20 18 12 4-8 7 33 55Z M126 124l21 18-12 4 8 7-33 55Z"/>
    <path fill="none" strokeWidth="1.4" stroke="#b6ddec" opacity=".7" d="m75 141 16-14 14 61m22-61 15 13m-11 32 9-17"/>
    <path fill="none" strokeWidth="1.6" d="m110 206v23m-42-14 23 2m40 0 22-2m-79-40 9 9m61-6-4 5"/>
    <path fill="#eff7fb" strokeWidth="1.5" d="m133 170 7-7 2 3 4-2 2 5-16 3Z"/>
    <circle cx="110" cy="211" r="2.7" fill="var(--tie)" strokeWidth="1.5"/>
    <path stroke="var(--tie)" strokeWidth="2" d="m88 153 2 4m2-5 2 4"/>
  </>
}

function Legs({ pose, seated }: { pose: Pose; seated: boolean }) {
  return <>
    {[-1,1].map(side => <g key={side} transform={'translate(110 0) scale(' + side + ' 1)'}>
      <g className={pose === 'stomp' && side === -1 ? 'toon-step' : pose === 'falling' ? 'toon-kick' : seated ? 'toon-shin' : ''}>
        <path fill="#1c2230" d="M0 220 39 222 43 278 40 282 49 321 44 330H14L7 283Z" />
        <path fill="var(--jacket)" stroke="none" d="M12 239 38 237 41 276 31 272 38 282 46 321 40 327 24 325 19 292 24 286 16 276Z"/>
        <path strokeWidth="1.7" fill="none" d="m12 277 17 5-10 4m-2 33 17 4m-2-71 4 21m5 44 4-4"/>
        <path fill="#161d2a" d="m14 329 30-2q4 9 15 12 10 3 8 11l-22 2-31-3Z"/>
        <path fill="#61748b" strokeWidth="1.4" d="M14 345q25 5 53 1v5q-25 3-53-1Z"/>
        <path fill="none" stroke="#8aa0ba" strokeWidth="1.6" d="m37 334 7-2m-3 5 7-2m4 6q6-1 9 2"/>
        {seated && <path fill="var(--jacket)" d="M2 250Q-2 225 17 222Q35 217 42 234L43 263Q21 250 10 269L8 275Z"/>}
      </g>
    </g>)}
  </>
}

// Arms use the shoulder at (155,145) as their local pivot. Mirror the drawing
// for the opposite side so the wrist and cuff stay joined during a gesture.
type Gesture = 'type'|'point'|'reach'|'hip'|'flail'|'wave'|'side'|'notes'

function Sleeve({ gesture }: { gesture: Gesture }) {
  const point = gesture === 'point'
  const reach = gesture === 'reach'
  if (gesture === 'side') return <g>
    <path fill="var(--jacket)" d="M154 136q12 2 12 12l4 41-4 43-17-1 1-49-1-23"/>
    <path fill="var(--lapel)" stroke="none" d="m161 142 6 44-6-8Z"/>
    <path fill="none" strokeWidth="1.6" d="m166 184-10 8 7-1m-12 31 11 2"/>
    <path fill="#fafbff" d="m151 230 14 1-1 7-13-1Z"/>
    <path fill="var(--skin)" d="m151 237-6 11q-2 6 4 5l1 4q15 9 16-7l-2-12Z"/>
    <path fill="none" strokeWidth="1.5" d="m150 246-1 7m5-2v7m5-7-1 8"/>
  </g>
  if (gesture === 'notes') return <g>
    <g transform="rotate(12 116 195)">
      <rect x="91" y="151" width="69" height="88" rx="6" fill="#233041"/>
      <rect x="96" y="157" width="59" height="73" rx="2" fill="#c4edec"/>
      <path d="M104 165h35m-35 6h19m-19 13h39" fill="none" stroke="#598799" strokeWidth="3"/>
      <path d="m106 210 7-12 11 4 18-14" stroke="#008578" strokeWidth="4" fill="none"/>
    </g>
    <path fill="var(--jacket)" d="M158 137q7 0 10 13l13 50q2 9-10 14l-39 8-4-24 27-5-1-20"/>
    <path fill="white" d="m127 198 6-2 6 24-10 1Z"/>
    <path fill="var(--skin)" d="M128 199q-11-14-13-7l4 8-14-1q-6 1-3 6l-2 5q0 14 31 9Z"/>
    <path d="m103 205 9 1m-11 5 12 1m43-20 9-2" fill="none" strokeWidth="1.6"/>
  </g>
  return <g className={'toon-' + gesture}>
    {gesture === 'hip' || gesture === 'type' ? <>
      <path fill="var(--jacket)" d="M155 136q8-2 14 9l20 35q2 7-3 11l-30 25-13-17 22-18-14-26" />
      <path fill="var(--lapel)" stroke="none" d="m159 139 27 42-14-10-7-17Z"/>
      <path fill="#121a2c" stroke="none" d="m186 184-32 17-5-5 18-15-1-7 8 7Z"/>
      <path fill="none" d="M155 138q-5 5-4 18m13 25 9-1m-2 5 6-4" strokeWidth="1.6"/>
      <g className={gesture === 'type' ? 'toon-hand' : ''}>
        <path fill="white" d="m142 197 7-4 13 17-8 6Z"/>
        <path fill="var(--skin)" d="M152 211q-5 11-17 10l-11-4q-5-5 0-8-4-5 2-7 0-5 7-5 7-8 13 3Z"/>
        <path fill="none" strokeWidth="1.7" d="m133 197 7 6m-14-1 9 6m-11 1 8 4"/>
      </g>
    </> : <>
      <path fill="var(--jacket)" d="M153 136q7-2 13 6l19 20 8-28 22 5-14 48q-3 8-13 6l-38-35"/>
      <path fill="var(--lapel)" stroke="none" d="m157 138 30 30 10-29 5 4-14 35-28-33Z"/>
      <path fill="none" d="m185 162 6 15m-5-9-7-4" strokeWidth="1.8"/>
      <path fill="white" d="m193 135 2-8 19 4-2 9Z"/>
      {point ? <path fill="var(--skin)" d="M195 128q-15-18 1-18l1-22q4-7 8 0l1 16q11-2 14 9l-7 18Z"/>
        : reach ? <>
          <path fill="#aabbd0" d="m204 127 11-24q-7-10 3-19v10l8 2 5-9q6 14-7 18l-10 27Z"/>
          <path fill="var(--skin)" d="m194 127-3-15q0-8 6-6l3 5q8-4 19 0 4 5 0 9l-6 11Z"/>
        </> : <path fill="var(--skin)" d="m195 128-14-24q0-7 7-3l7 7-3-21q1-6 7-2l5 17 3-22q4-4 7 2l-1 23 9-13q6-2 6 5l-10 29-5 5Z"/>}
      <path fill="none" strokeWidth="1.6" d="m197 111 7 5-3 5m8-10 9 3m-8 3 7 3"/>
    </>}
  </g>
}

function arm(actor: Actor, pose: Pose, right: boolean): Gesture {
  if (pose === 'falling') return 'flail'
  if (pose === 'swing' || pose === 'coding') return 'type'
  if (pose === 'stomp') return 'hip'
  if (pose === 'idea' && right) return 'point'
  if (pose === 'server') return right ? 'hip' : 'reach'
  if (actor === 'basmala') return right ? 'wave' : 'side'
  if (actor === 'manager') return right ? 'side' : 'notes'
  if (actor === 'mosalam') return right ? 'notes' : 'side'
  if (actor === 'nabil' || actor === 'amr') return right ? 'hip' : 'side'
  if (actor === 'fares' || actor === 'seif') return right ? 'wave' : 'hip'
  if (actor === 'ibrahim') return right ? 'side' : 'hip'
  return 'hip'
}

function Laptop() {
  return <g className="toon-lid">
    <path fill="#c8d7e5" d="M61 188Q60 182 67 182H153Q160 182 159 188L152 239H68Z" />
    <path fill="#93a9bd" stroke="none" d="m64 186 86 50H70Z"/>
    <path fill="none" stroke="white" strokeWidth="2" d="M66 185h89" />
    <path fill="#f9fdff" stroke="none" d="M111 204q-1-6 6-8-1 7-6 8m-1 2c4-1 6-3 10 1q-6 6 0 10c-4 9-6 4-10 4-4 0-7 4-10-5-3-9 2-14 10-10Z"/>
    <path fill="#73899f" d="M54 238h112l-7 6H61Z"/>
    <path fill="none" stroke="#a3fffa" strokeWidth="1.6" d="M86 241h48"/>
  </g>
}

export function Person({ id, pose='stand', mood='happy', kid=false, className='', style }: {
  id: EngineerId; pose?: Pose; mood?: Mood; kid?: boolean; className?: string; style?: CSSProperties
}) {
  const actor = kid ? 'kid' : id
  const [jacket, lapel, tie, skin, build, , height] = wardrobe[actor]
  const seated = pose === 'coding' || pose === 'swing'
  return <svg viewBox="0 0 220 355" aria-hidden="true" className={'char-svg pose-' + pose + ' ' + className}
    style={{'--jacket':jacket,'--lapel':lapel,'--tie':tie,'--skin':skin,...style} as CSSProperties}>
    <g transform={'translate(0 ' + (355 * (1-height)) + ') scale(1 ' + height + ')'} stroke="#0b0e18" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {pose === 'coding' && <g fill="#304555"><path d="M50 243h120v13H50Z"/><path d="m56 256-7 95h9l9-95Zm108 0 7 95h-9l-9-95Z"/></g>}
      <g transform={'translate(' + (110*(1-build)) + ' 0) scale(' + build + ' 1)'}>
        <Legs pose={pose} seated={seated}/>
        <g className="toon-upper">
          {actor === 'basmala' ? <Blazer/> : <Suit/>}
          {[-1,1].map(side => <g key={side} transform={side === -1 ? 'translate(220 0) scale(-1 1)' : ''}>
            <Sleeve gesture={arm(actor, pose, side === 1)}/>
          </g>)}
        </g>
      </g>
      {seated && <Laptop/>}
      <Face id={actor} mood={mood} />
    </g>
  </svg>
}

export function RestingAtef() {
  return <svg className="resting-atef-svg" viewBox="0 0 355 180" aria-hidden="true">
    <g stroke="#0b0e18" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path fill="#202d43" d="m38 93 71-8 70 39-12 48-68-15-73 8-3-30 56-9-43-5Z"/>
      <path fill="#101a2a" d="M40 86q-30-14-33 36l35-6ZM26 127q-19-3-20 46l28-4Z"/>
      <path fill="#30455c" d="m151 114 96-22 36 59-46 20-99-1Z"/>
      <path fill="white" d="m253 118-74 22 83-3Z"/>
      <path fill="#21c8b5" d="m247 124-55 13 57-6Z"/>
      <path fill="#233249" d="M235 150q59 10 53-32h21q4 61-79 54"/>
      <path fill="#de9363" d="m241 115 20-29 25 15-26 35Z"/>
      <path fill="white" d="m232 103 11 33 14 3-3-14-17-28Z"/>
      <g className="toon-doze">
        <g transform="translate(168 -6) rotate(26 110 119)"><Face id="atef" mood="sleep" /></g>
        <path fill="#edaa76" d="M289 120q-13-7-6-15l15-16q6-8 8-3l-2 8 9-8q6-2 3 8l-5 12-4 17Z"/>
        <path d="m304 94-6 8m14-7-7 10" fill="none" strokeWidth="1.5" />
        <path d="m286 115 25 5-2 9-26-6Z" fill="white" />
        <path fill="#344966" d="M247 111q-5 12-47 17l-44 33-15-16 47-42q30-15 45-7"/>
        <path fill="#de9363" d="m146 148-22-5q-17-1-12 14l16 5 16-2 9-4Z"/>
      </g>
    </g>
    <text className="toon-zzz" x="166" y="80" fontSize="37" fontWeight="800" fill="#76f7e6">z Z</text>
  </svg>
}
