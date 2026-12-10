// Original illustrations for the video selector. No TikTok media is rehosted.
const diagrams = [
  // Bridge deck, moving load and piers
  `<path d="M10 196q18-9 36 0t36 0t36 0t36 0t36 0t36 0t36 0M10 209q18-9 36 0t36 0t36 0t36 0t36 0t36 0t36 0"/>
  <path d="M54 186v-62h22v62m108 0v-62h22v62M20 115h220v12H20Z" fill="#fff"/>
  <path d="M27 113Q67 6 130 112Q193 6 233 113M65 66v46m130-46v46M43 88v24m44-43v43m86-43v43m44-24v24"/>
  <path d="M100 102V88l10-3 8-15h28l11 15 12 4v13Z" fill="#fbd06b"/><circle cx="115" cy="102" r="7" fill="currentColor"/><circle cx="154" cy="102" r="7" fill="currentColor"/>
  <path d="M130 18v34m-9-10 9 10 9-10M65 144v26m-8-9 8 9 8-9m130-17v26m-8-9 8 9 8-9" stroke="#008667"/>`,
  // Wave curling toward the seawall
  `<circle cx="67" cy="47" r="21" fill="#ffd477"/>
  <path d="M107 40q10-9 20 0 10-9 20 0m-28 15q7-6 14 0 7-6 14 0"/>
  <path d="M159 188q62-82 4-108V65h49l18 123Z" fill="#fff"/>
  <path d="M188 78q24 28 15 62" stroke="#9990e4"/>
  <path d="M12 154q25-2 49-36 34-53 80-11-25-5-25 13 0 29 65 33l-8 43H12" fill="#74cbdf"/>
  <path d="M16 169q41-7 61-44m-14 51q16-9 25-29m11 15q14 13 40 13" stroke="#fff"/>
  <path d="m130 194 7-17 19-7 9-20 23-6 15 13 12 7 8 30Z" fill="#c3baff"/>
  <path d="m156 170 12 5 12-13 8-18m-8 18 14 10 10-14m-36 17 3 18m23-21 5 21M12 195h234M29 209h194"/>
  <path d="M155 127q13-14 1-28l-16-12m1 12-2-13 15-1" stroke="#007653"/>`,
  // Escalator and side brush
  `<path d="M20 205h53v-39h48v-39h48V88h48V49h24v156Z" fill="#fff"/><path d="M14 175 205 19h26M18 163 201 12h29" stroke-width="7"/>
  <path d="M32 183 223 28" stroke-width="12" stroke-dasharray="2 6" stroke="#007653"/>
  <path d="M96 204h137m-89-21h88m-38-21h38M227 94q-18 12-44 1m14-9-15 9 8 14" stroke="#007653"/>`,
  // Four independent objects
  `<g fill="#fff"><rect x="20" y="16" width="100" height="92" rx="15"/><rect x="136" y="16" width="100" height="92" rx="15"/><rect x="20" y="122" width="100" height="92" rx="15"/><rect x="136" y="122" width="100" height="92" rx="15"/></g>
  <g fill="#c6e9ff">${Array.from({length:9},(_,i)=>'<circle cx="'+(48+22*(i%3))+'" cy="'+(40+22*Math.floor(i/3))+'" r="8"/>').join('')}</g>
  <rect x="148" y="40" width="76" height="45" rx="5"/><path d="M156 49h44v26h-44z" fill="#c0b6ff"/><circle cx="212" cy="55" r="3"/><circle cx="212" cy="69" r="3"/>
  <path fill="#ffdf80" d="M42 141h57v38l-18 18H42Z"/><path d="M81 197v-18h18m-42-24h26m-26 11h17"/>
  <path d="M186 173v26" stroke-width="8"/><path d="M167 178v-26a19 19 0 0 1 38 0v26Z" fill="#ff9573"/><path d="M179 146v17"/>`,
  // Finish line
  `<path d="M32 212V32m196 180V32M15 212h230M33 34q97 21 194 0v30Q130 85 33 64Z" fill="#fff"/><path d="M34 49q96 20 192 0" stroke-dasharray="15 15" stroke-width="14"/>
  <circle cx="145" cy="99" r="13" fill="#ffd687"/><path d="m133 119-22 35 30 16 15 33m-45-49-21 29-34-8m42-52 33-4 19 22 27-14" stroke-width="10"/>
  <path d="M64 97h36m-55 13h35m-28 40h25m72 55h21M45 184l10-16"/>`
];
function preview(index, title, time, load) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'poster';
  button.setAttribute('aria-label', 'Load TikTok video — ' + title);
  button.innerHTML = '<svg viewBox="0 0 260 230" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' +
    diagrams[index] + '</svg><span>▶ &nbsp;Load video · ' + time + '</span><small>Plays through TikTok</small>';
  button.addEventListener('click', load, {once:true});
  return button;
}
