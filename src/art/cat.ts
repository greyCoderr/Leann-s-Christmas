/* The cat: black, with a soft lavender outline. */
const INK = '#120C1C', LINE = '#CDBFDC', PINK = '#D98BA0', EYE = '#F0C35A', CREAM = '#F2E8D5'

/** Head only. Spans x 36-204, y 14-164. Class on a parent picks the face:
 *  is-happy / is-asleep / is-open-mouth. */
export const catHead = () => `
<g class="cat-head">
  <g class="ear ear-l"><path d="M45 84L46 21C47 14 52 13 57 17L96 46Z" fill="${INK}" stroke="${LINE}" stroke-width="5" stroke-linejoin="round"/><path d="M56 36L58 72L82 52Z" fill="${PINK}"/></g>
  <g class="ear ear-r"><path d="M195 84L194 21C193 14 188 13 183 17L144 46Z" fill="${INK}" stroke="${LINE}" stroke-width="5" stroke-linejoin="round"/><path d="M184 36L182 72L158 52Z" fill="${PINK}"/></g>
  <path d="M45 82C52 58 84 41 120 41C156 41 188 58 195 82C210 132 172 164 120 164C68 164 30 132 45 82Z" fill="${INK}"/>
  <path d="M45 84C30 132 68 164 120 164C172 164 210 132 195 84M92 45Q120 38 148 45" fill="none" stroke="${LINE}" stroke-width="5" stroke-linecap="round"/>
  <path d="M120 52v15M105 55l3 13M135 55l-3 13" stroke="${LINE}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
  <g class="eyes-open">
    <ellipse cx="88" cy="98" rx="18" ry="20" fill="${EYE}"/><ellipse cx="152" cy="98" rx="18" ry="20" fill="${EYE}"/>
    <g class="pupils"><ellipse cx="88" cy="99" rx="8" ry="15" fill="${INK}"/><ellipse cx="152" cy="99" rx="8" ry="15" fill="${INK}"/>
    <circle cx="92" cy="91" r="4" fill="${CREAM}"/><circle cx="156" cy="91" r="4" fill="${CREAM}"/></g>
  </g>
  <g fill="none" stroke="${EYE}" stroke-width="6" stroke-linecap="round">
    <path class="eyes-happy" d="M71 103Q88 82 105 103M135 103Q152 82 169 103"/>
    <path class="eyes-asleep" stroke="${LINE}" d="M71 98Q88 113 105 98M135 98Q152 113 169 98"/>
  </g>
  <path d="M111 121Q120 118 129 121L120 131Z" fill="${PINK}" stroke="${PINK}" stroke-width="2" stroke-linejoin="round"/>
  <path class="mouth-shut" d="M120 131q-6 14-20 7M120 131q6 14 20 7" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linecap="round"/>
  <g class="mouth-open"><ellipse cx="120" cy="145" rx="13" ry="12" fill="#7A2A24" stroke="${CREAM}" stroke-width="2.5"/><path d="M111 150q9-9 18 0q-9 9-18 0" fill="${PINK}"/></g>
  <path d="M60 116L10 106M60 125L8 128M62 134L16 148M180 116L230 106M180 125L232 128M178 134L224 148" stroke="${CREAM}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
</g>`

const tail = (d: string, cls = 'tail') => `<g class="${cls}" fill="none" stroke-linecap="round">
  <path d="${d}" stroke="${LINE}" stroke-width="25"/><path d="${d}" stroke="${INK}" stroke-width="15.5"/></g>`

/** Inner drawing of the sitting cat, 240 x 290. */
export const sittingCatInner = () => `
  ${tail('M160 268C226 276 240 214 206 200C186 193 178 214 194 221')}
  <g stroke="${LINE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M80 142C46 182 36 238 52 276H188C204 238 194 182 160 142Z" fill="${INK}"/>
    <path d="M54 262C48 236 62 216 82 222M186 262C192 236 178 216 158 222" fill="none" stroke-width="3.5" opacity=".6"/>
    <path d="M84 276C82 258 114 258 116 276ZM124 276C126 258 158 258 156 276Z" fill="${INK}"/>
    <path d="M94 274v-6M105 274v-6M135 274v-6M146 274v-6" stroke-width="2.5"/>
    <path d="M100 256V220M140 256V220" fill="none" stroke-width="3" opacity=".6"/>
    <path d="M108 196l6 9M120 194v13M132 196l-6 9" fill="none" stroke-width="3" opacity=".6"/>
  </g>
  <path d="M74 152Q120 190 166 152" fill="none" stroke="#B8392B" stroke-width="10" stroke-linecap="round"/>
  <circle cx="120" cy="178" r="8" fill="${EYE}"/><path d="M114 180h12" stroke="${INK}" stroke-width="2"/>
  ${catHead()}`

export const sittingCat = (cls = '', label = 'A black cat sitting') =>
  `<svg class="cat ${cls}" viewBox="0 0 244 292" role="img" aria-label="${label}">${sittingCatInner()}</svg>`

/** Curled up under the parol. Add .is-awake to open its eyes. */
export const sleepingCat = () => `
<svg class="sleeper is-asleep" viewBox="0 0 250 132" role="img" aria-label="A cat asleep">
  <g class="breath">
    <path d="M54 116C48 56 108 26 162 40C222 54 238 100 214 118Z" fill="${INK}" stroke="${LINE}" stroke-width="3.4" stroke-linejoin="round"/>
    <path d="M150 114C146 86 176 74 196 90" fill="none" stroke="${LINE}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
  </g>
  <g class="wag" fill="none" stroke-linecap="round"><path d="M212 111C190 124 158 121 128 119" stroke="${LINE}" stroke-width="18"/><path d="M212 111C190 124 158 121 128 119" stroke="${INK}" stroke-width="11.4"/></g>
  <g transform="translate(-2 20) scale(.62)">${catHead()}</g>
</svg>`

/** The tiny figurine: a white cat with black and orange patches on her back. */
export const calicoCat = () => `<svg class="cat" viewBox="0 0 118 128" aria-hidden="true">
  <defs><clipPath id="calico"><path d="M34 58C30 80 28 104 30 120H88C104 120 108 100 100 82C92 62 74 48 58 46Z"/></clipPath></defs>
  <g fill="none" stroke-linecap="round"><path d="M88 114C108 116 114 98 106 88" stroke="#8D7BA0" stroke-width="13"/><path d="M88 114C108 116 114 98 106 88" stroke="#FBF7EF" stroke-width="8.500"/><path d="M109 97C110 93 108 90 106 88" stroke="#1C1526" stroke-width="8.500"/></g>
  <path d="M34 58C30 80 28 104 30 120H88C104 120 108 100 100 82C92 62 74 48 58 46Z" fill="#FBF7EF"/>
  <g clip-path="url(#calico)"><path d="M62 40C60 56 72 66 84 62C96 58 92 40 78 38Z" fill="#1C1526"/><path d="M78 68C72 80 80 94 94 92C112 90 112 68 98 62C90 59 82 60 78 68Z" fill="#E08A2E"/><path d="M84 98C78 106 84 116 94 114C106 112 104 98 96 95C91 93 87 94 84 98Z" fill="#1C1526"/></g>
  <path d="M34 58C30 80 28 104 30 120H88C104 120 108 100 100 82C92 62 74 48 58 46M46 119V98M60 119C58 108 70 98 80 104" fill="none" stroke="#8D7BA0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M14 34L13 7L30 19Q41 15 52 19L69 7L68 34C74 54 60 66 41 66C22 66 8 54 14 34Z" fill="#FBF7EF" stroke="#8D7BA0" stroke-width="3" stroke-linejoin="round"/>
  <path d="M52 19L69 7L68 33C60 32 53 27 52 19Z" fill="#E08A2E"/><path d="M14 33L13 7L30 19C29 27 22 32 14 33Z" fill="#1C1526"/>
  <path d="M27 42q4-5 8 0M47 42q4-5 8 0" fill="none" stroke="#1C1526" stroke-width="3" stroke-linecap="round"/><path d="M38 49H44L41 53Z" fill="#D98BA0" stroke="#D98BA0" stroke-width="1.500" stroke-linejoin="round"/><path d="M41 53q-2 5-7 3M41 53q2 5 7 3" fill="none" stroke="#1C1526" stroke-width="1.800" stroke-linecap="round"/>
</svg>`

/** Cat looking out over a window sill: head with two paws. */
export const peekingCat = () => `${catHead()}
  <g fill="${INK}" stroke="${LINE}" stroke-width="5" stroke-linejoin="round"><path d="M58 172C54 144 94 144 92 172Z"/><path d="M148 172C146 144 186 144 182 172Z"/></g>`

export const dangleTail = () => tail('M0 0C2 26 -4 44 10 52C24 58 30 42 20 38', 'clue clue-tail')
export const peekEars = () => `<g class="clue clue-ears"><path d="M0 40L3 4L22 20H42L61 4L64 40Z" fill="${INK}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/><path d="M9 16L10 30L18 23ZM55 16L54 30L46 23Z" fill="${PINK}"/></g>`
