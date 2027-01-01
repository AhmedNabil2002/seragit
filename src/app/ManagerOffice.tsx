import { useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { Face } from './Characters'
import { useLocale } from './locale'
import '../styles/manager-office.css'

function OfficeWindow() {
  return <>
    <defs>
      <linearGradient id="office-sky" x2="0" y2="1">
        <stop stopColor="#132744"/><stop offset=".5" stopColor="#207798"/>
        <stop offset=".77" stopColor="#f3a586"/><stop offset="1" stopColor="#a0778e"/>
      </linearGradient>
      <linearGradient id="office-tile" x2="0" y2="1">
        <stop stopColor="#1a5460"/><stop offset="1" stopColor="#09181f"/>
      </linearGradient>
      <linearGradient id="office-hall">
        <stop stopColor="#06303c"/><stop offset=".88" stopColor="#20c6bc"/><stop offset="1" stopColor="#91ffdc"/>
      </linearGradient>
      <linearGradient id="office-lamp" x2="0" y2="1">
        <stop stopColor="#ffe5aa" stopOpacity=".48"/><stop offset="1" stopColor="#ffd175" stopOpacity="0"/>
      </linearGradient>
      <pattern id="office-windows" width="19" height="21" patternUnits="userSpaceOnUse">
        <path stroke="#57c9d0" strokeWidth="4" d="M2 3h4m5 0h5M2 11h4"/>
        <path stroke="#ffdc8c" strokeWidth="4" d="M11 11h4"/>
      </pattern>
      <clipPath id="office-arch"><rect x="114" y="11" width="412" height="230" rx="52"/></clipPath>
      <clipPath id="office-path"><path d="M20 51h600v290H20z"/></clipPath>
      <clipPath id="office-door"><path d="M18 70h116v226H18z"/></clipPath>
    </defs>
    <g clipPath="url(#office-arch)">
      <path fill="url(#office-sky)" d="M114 10h412v208H114z"/>
      <path fill="#eaffec" d="M204 33h2v2h-2zM387 61h2v2h-2zM481 49h3v3h-3zM256 72h2v2h-2z"/>
      <path fill="#fff0ca" d="M234 50a16 16 0 0 0 24 18 17 17 0 1 1-24-18"/>
      <path fill="#335570" d="M120 138h47v-25h28v16h17v-8h23v21h10v-33h24v14h33v17h62v-31h15v23h12v-14h24v14h44v-25h17v25h54v81H120z"/>
      <g fill="#143553" stroke="#12304d" strokeWidth="3">
        <path d="M433 156q8-37-1-64h19q-9 27-2 64zM433 92l-3-11h23l-2 11zM441 81V48"/>
        <path stroke="#ffd59f" d="M431 84h21"/>
        <path stroke="#6792a2" strokeWidth="1.5" d="M436 95l10 14-8 13 8 14-10 15m11-56-10 14 8 13-8 14 10 15"/>
      </g>
      <path fill="#0a293a" d="M114 159h48v-20h44v16h10v-10h33v21h104v-25h58v17h50v-23h14v-14h24v14h30v74H114z"/>
      <path fill="url(#office-windows)" opacity=".72" d="M163 145h38v39h-38zM217 149h30v36h-30zM391 148h16v32h-16zM463 144h30v36h-30z"/>
      <path fill="#b9f4ff" opacity=".08" d="M148 5h71l-92 179h-71zM401 6h31l-90 178h-31zM445 5h11l-90 178h-11z"/>
      <path stroke="#0e2837" strokeWidth="7" d="M213 0v206M411 0v206M112 190h415"/>
      <path fill="#102d38" d="M112 198h417v52H112z"/>
      <path stroke="#47949d" strokeWidth="3" d="M112 196h415"/>
    </g>
    <rect x="114" y="11" width="412" height="230" rx="52" fill="none" stroke="#23505d" strokeWidth="5"/>
    <path fill="url(#office-tile)" d="M134 231h372l131 70q-4 43-317 43T3 301z"/>
    <path d="M121 258h398M70 290h500M51 319h538M245 236 114 333m280-97 130 97M320 236v107" stroke="#39606d" opacity=".44"/>
    <g>
      <path stroke="#051319" strokeWidth="4" d="M180 11v40"/>
      <path fill="url(#office-lamp)" d="m161 67-45 125h128L199 67z"/>
      <path fill="#ffc573" stroke="#332e39" strokeWidth="2" d="M158 66q3-19 22-19t22 19z"/>
      <ellipse fill="#fff4c4" cx="180" cy="66" rx="21" ry="4"/>
    </g>
  </>
}

function Door({ exit = false }: { exit?: boolean }) {
  return <g transform={exit ? 'translate(640) scale(-1 1)' : undefined}>
    <rect x="6" y="55" width="140" height="243" rx="12" fill="#102331" stroke="#254659" strokeWidth="4"/>
    <path d="M18 296V75q0-5 6-5h104q6 0 6 5v221" stroke="#4b838a" strokeWidth="3" fill="url(#office-hall)"/>
    <path fill="#0a3c4a" d="m19 70 85 60v122l-86 44z"/>
    <path fill="none" stroke="#75fdf1" strokeWidth="3" d="m20 91 65 44v111l-65 27m91-186v188"/>
    <path fill="#61ffda" d="M49 60h54v4H49z"/>
    <g clipPath="url(#office-door)">
      <g className={exit ? 'office-exit' : 'office-entrance'}>
        <rect x="18" y="70" width="116" height="226" fill="#19374a" stroke="#071621" strokeWidth="5"/>
        <path fill="#245169" d="M22 75h108L22 240z"/>
        <rect x="35" y="87" width="82" height="87" rx="6" fill="#0a202e" stroke="#59828f" strokeWidth="2"/>
        <path fill="#244858" d="M38 132 69 90h33l-60 81h-4zm12 39 61-81h4v10l-54 71z"/>
        <path fill="#6fd4d0" d="M59 145h8l12-27h-8zm11 0h8l12-27h-8z"/>
        <rect x="107" y="185" width="10" height="39" rx="5" fill="#b5d3d7" stroke="#0b202c" strokeWidth="3"/>
        <path d="M36 259h77m-77 7h77m-77 7h77" stroke="#0c2534" strokeWidth="4"/>
      </g>
    </g>
    <path stroke="#36727c" strokeWidth="4" d="M9 296h132"/>
  </g>
}

function Manager() {
  return <g stroke="#08111f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <rect x="249" y="85" width="142" height="155" rx="26" fill="#152436" stroke="#497386"/>
    <path fill="#263247" d="M303 115l-40 12-14 78h142l-14-78-40-12z"/>
    <path fill="#e4f5fc" d="M300 112h40l-20 76z"/>
    <path fill="#20d5c1" d="m311 128 9-6 9 6-4 10 6 39-11 11-10-11 6-39z"/>
    {[-1, 1].map(side => <g key={side} transform={'translate(320 0) scale(' + side + ' 1)'}>
      <path fill="#485370" d="m19 114 20 22-14 3 8 8-33 41z"/>
      <path fill="#263247" d="M54 127q10-1 15 13l13 38q4 16-14 20l-19-31"/>
      <path fill="#485370" stroke="none" d="m59 133 20 47-13-10z"/>
      <g className="office-elbow">
        <g className={'office-type' + (side < 0 ? ' office-other-hand' : '')}>
          <g className="office-sleeve">
            <path fill="#29344a" d="M81 180q3 12-10 15L32 195l2-24 34 3"/>
            <path fill="#fff" d="m35 171-10-1-2 23 10 1z"/>
          </g>
          <path className="office-fingers" fill="#eea678" d="M53 177q-9-8-17-1l-4 9q-1 7 8 6h13z"/>
          <path className="office-palm" fill="#eea678" d="M24 174q-10-13-16-12-6 2 2 9l-14-3q-6-1-4 5-8 1-4 8l8 7q8 8 27 2z"/>
        </g>
      </g>
    </g>)}
    <g className="office-look">
      <g transform="translate(320 121) scale(.82) translate(-110 -119)">
        <g className="office-focus"><Face id="manager" mood="focused"/></g>
        <g className="office-puzzled"><Face id="manager" mood="shocked"/></g>
      </g>
    </g>
    <g className="office-question">
      <path fill="#ffe27f" d="M371 68q-8-6-8-18a26 26 0 1 1 26 26q-4 0-9-2l-15 5z"/>
      <path strokeWidth="6" fill="none" d="M381 42c3-12 21-8 16 2-2 5-8 4-8 10"/>
      <circle cx="389" cy="64" r="2.5"/>
    </g>
  </g>
}

function Desk() {
  return <g stroke="#0a1324" strokeWidth="3" strokeLinejoin="round">
    <ellipse cx="320" cy="284" rx="161" ry="11" fill="#070f1e" opacity=".72" stroke="none"/>
    <path fill="#182534" d="M181 210h278v76h-18v-21H199v21h-18z"/>
    <path fill="#254356" d="M207 217h226v43H207z"/>
    <path fill="#93533e" d="M169 204h302v16H169z"/>
    <path fill="#efae6a" d="M169 204l11-13h280l11 13z"/>
    <path stroke="#ffc77f" strokeWidth="2" d="M170 206h300"/>
    <path fill="none" stroke="#85bbb8" strokeWidth="2" d="M217 238h57m92 0h57"/>
    <image href="/mark.svg" x="294" y="227" width="52" height="22"/>
    <path fill="#1fcab1" d="M203 173h29l-2 20q0 8-25 3z"/>
    <path fill="none" stroke="#54eed1" strokeWidth="4" d="M203 179q-18-1-10 11l11 1"/>
    <path className="office-steam" fill="none" stroke="#d3f6ff" d="M213 167c8-9-8-12-1-24m9 22c8-10-8-9 0-18"/>
    <path fill="#abc5d6" d="M276 158q-2-8 6-8h76q8 0 6 8l-6 40h-76z"/>
    <path fill="#7994b4" stroke="none" d="M279 154l73 43h-69z"/>
    <path fill="#f6fcff" stroke="none" d="M320 165q0-7 7-9-1 9-7 9m0 2q-16-6-11 11 5 10 11 5 7 5 11-6-8-5-1-10-4-4-10 0"/>
    <path fill="#d7eaf7" d="M263 196h114l-7 7H270z"/>
    <path fill="#ed977c" d="M396 188h53v10h-53z"/>
    <path fill="#57c9da" d="M401 179h45v9h-45z"/>
    <path stroke="#fff8de" strokeWidth="3" d="M407 183h38m-44 10h47"/>
  </g>
}

function WalkingLeg({ back = false }: { back?: boolean }) {
  return <g transform={'translate(' + (back ? -6 : 6) + ' 144)'} opacity={back ? .85 : 1}>
    <g className={'office-thigh' + (back ? ' office-back' : '')}>
      <path fill="#2e3546" d="M-12-6h24l-2 41h-20z"/>
      <g className="office-knee">
        <path fill="#2e3546" d="M-10 32h20l2 31h-25z"/>
        <path d="m-10 36 10 3-6 4" fill="none" strokeWidth="1.5"/>
        <path className="office-shoe" fill="#192030" d="M-11 62h21q4 7 13 7 6 1 4 7h-38z"/>
      </g>
    </g>
  </g>
}

function BrokenServer() {
  return <g>
    {/* A couple of patch cables are all that's holding the rack together. */}
    <path d="M-95 53C-97 119-54 115-47 60M-103 42Q-61 90-51 38" strokeWidth="7" fill="none"/>
    <path d="M-95 53C-97 119-54 115-47 60" stroke="#ff8151" strokeWidth="3.5" fill="none"/>
    <path d="M-103 42Q-61 90-51 38" stroke="#36ead6" strokeWidth="3" fill="none"/>
    <g transform="rotate(6 -32 82)">
      <path fill="#95bfce" d="M-63 20h38q5 0 5 5v53q0 5-5 5h-38l8-19-12-10 13-17-14-4Z"/>
      <path d="M-60 26h35" stroke="#efffff" strokeWidth="2"/>
      {[34,50,66].map(y => <g key={y}>
        <rect x="-52" y={y} width="27" height="12" rx="2" fill="#10293a" strokeWidth="1.5"/>
        <path d={`M-47 ${y+4}h17m-17 4h17`} stroke="#6496a8" strokeWidth="2"/>
      </g>)}
      <path fill="none" stroke="#ffb34e" strokeWidth="3" d="m-60 23-4 8 13 5-12 17 11 10-8 17"/>
    </g>
    <g className="office-broken-rack">
      <path fill="#95bfce" d="M-80 20h-45q-5 0-5 5v53q0 5 5 5h45l8-19-12-10 13-17-14-4Z"/>
      <path d="M-125 26h39" stroke="#efffff" strokeWidth="2"/>
      {[34,50,66].map(y => <g className="office-rack" key={y}>
        <rect x="-125" y={y} width="36" height="12" rx="2" fill="#10293a" strokeWidth="1.5"/>
        <circle cx="-118" cy={y+6} r="3.4" fill="#3fffd7" stroke="none"/>
        <circle className="office-led" cx="-106" cy={y+6} r="3.4" fill="#ff6541" stroke="none"/>
      </g>)}
      <path fill="none" stroke="#ffb34e" strokeWidth="3" d="m-85 23-4 11 13 5-12 16 12 10-7 14"/>
    </g>
    <g className="office-spark" fill="#ffef79" stroke="#54230e" strokeWidth="2">
      <path d="m-76-5-12 23h9l-5 16 20-24h-10l8-15Z"/>
      <path d="m-96 10-14-12 6-4zm36 4 10-16 6 6Z"/>
    </g>
  </g>
}

function Seif() {
  return <g clipPath="url(#office-path)">
    <g className="office-walk">
      <ellipse fill="#031019" opacity=".6" cy="218" rx="58" ry="7"/>
      <g className="office-bob" stroke="#090f19" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <WalkingLeg back/><WalkingLeg/>
        <g className="office-stride">
          <path d="M22 88q11-2 12 9l6 29-2 22H24" fill="#40495e"/>
          <path d="M26 146h13v6H26z" fill="white"/>
          <path d="M27 152q-9 16 4 16 13 2 7-16z" fill="#efae7c"/>
        </g>
        <path fill="#303748" d="M-37 81 4 73l25 15-5 33 5 28-15 2-5-6-5 7-37-3 4-35z"/>
        <path fill="#f4faff" d="m-7 78 25-1-8 57z"/>
        <path fill="#ffc65e" d="m1 89 7-4 6 6-3 6 5 29-7 7-5-8 2-28z" strokeWidth="2"/>
        <path fill="#495771" d="m-6 79-13 13 11 4-5 5 23 34zm22 0 9 13-6 3 4 5-13 35z"/>
        <BrokenServer/>
        <g transform="rotate(5 -32 82)">
          <path d="m-28 83-16 43q-4 7-12 0l-23-35 16-8 10 18 15-18" fill="#303748"/>
          <path d="m-78 95-5-9 16-7 5 9z" fill="#f2ffff"/>
          <path d="M-81 88q-17-12-10-21 4-3 8 5l5 2q-2-13 6-9l6 15z" fill="#f3b582"/>
        </g>
        <g transform="translate(12 80) rotate(6) scale(.68) translate(-110 -119)">
          <Face id="seif" mood="happy"/>
        </g>
      </g>
    </g>
  </g>
}

export function ManagerOffice() {
  const { t } = useLocale()
  const [take, setTake] = useState(0)
  const [paused, setPaused] = useState(false)
  const replay = t('Replay the office scene', 'إعادة مشهد المكتب')
  const toggle = paused ? t('Resume animation', 'تشغيل المشهد') : t('Pause animation', 'إيقاف المشهد مؤقتًا')
  return <div className="manager-office" data-paused={paused}>
    <svg key={take} viewBox="0 0 640 352" role="img" aria-label={t(
      'Seif carries a server snapped in two behind Tarek’s chair. The halves swing on their cables as he exits through the opposite door. Tarek looks around, shrugs and goes back to work.',
      'يدخل سيف حاملًا على كتفه سيرفر مكسورًا نصفين، يتأرجح أحدهما على الأسلاك. يمرّ خلف كرسي طارق عجان ويخرج من الباب المقابل. يلتفت طارق حوله في حيرة ثم يعود إلى عمله.'
    )}>
      <OfficeWindow/>
      <Door/><Door exit/>
      <Seif/>
      <Manager/>
      <Desk/>
    </svg>
    <div className="office-controls">
      <button type="button" title={toggle} aria-label={toggle} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={15}/> : <Pause size={15}/>}
      </button>
      <button type="button" title={replay} aria-label={replay} onClick={() => { setPaused(false); setTake(n => n + 1) }}>
        <RotateCcw size={15}/>
      </button>
    </div>
  </div>
}
