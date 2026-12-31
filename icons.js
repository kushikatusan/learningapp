const strokes = {
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
 review:'M3 4v6h6M3 10a9 9 0 1 1 2 8M12 7v5l3 2',
 chart:'M4 20v-7m8 7V4m8 16V9',
 settings:'M9.5 4 10 2h4l.5 2 2.8 1.6 2-.5 2 3.5-1.5 1.5V14l1.5 1.5-2 3.4-2-.5-2.8 1.6-.5 2h-4l-.5-2-2.8-1.6-2 .5-2-3.4L4.2 14v-3.9L2.7 8.6l2-3.5 2 .5Z M15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 arrow:'M3 12h17m-7-7 7 7-7 7', right:'M9 5l7 7-7 7',back:'M21 12H4m7-7-7 7 7 7',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.6 1.6m12.8 12.8L20 20M4 20l1.6-1.6M18.4 5.6 20 4',
 clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0M12 6v6l4 2',
 stack:'m2 7 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
 target:'M21.3 9a9.5 9.5 0 1 1-6.4-6M17 11a5 5 0 1 1-4-4m-1 5 5-5m0 0V4l3-3v3h3l-3 3Z',
 edit:'M15 5l4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Z',
 check:'m5 12 4.5 4.5L19 7', close:'m6 6 12 12M6 18 18 6',
 save:'M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4Z',
 sound:'M3 9h4l5-5v16l-5-5H3Zm13-1q4 4 0 8m3-11q7 7 0 14',
 stop:'M6 6h12v12H6Z', play:'M6 4v16l13-8Z',
 headphones:'M3 16v-4a9 9 0 0 1 18 0v4M3 14a2 2 0 0 1 2-2h2v8H5a2 2 0 0 1-2-2Zm18 0a2 2 0 0 0-2-2h-2v8h2a2 2 0 0 0 2-2Z',
 search:'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 5.5 5.5',
};
function icon(name, size=20, fill=false) {
 return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill ? 'currentColor':'none'}" stroke="currentColor" stroke-width="${name==='chart'?3:1.9}" stroke-linecap="round" stroke-linejoin="round"><path d="${strokes[name]}"/></svg>`;
}
const flame = '<svg aria-hidden="true" width="23" height="26" viewBox="0 0 24 26"><path fill="#ff8935" d="M12 1c2 9-9 9-9 16a9 9 0 0 0 18 0c0-6-3-10-5-11q1 5-2 6c2-7-2-11-2-11"/><path fill="#ffcf49" d="M12 12c1 4-4 5-4 9a4.5 4.5 0 0 0 9 0c0-3-2-6-5-9"/></svg>';

const illustrations = [
 // Camera
 '<path d="M16 13l3-6h11l4 6" fill="currentColor"/><rect x="5" y="13" width="38" height="27" rx="6" fill="currentColor"/><circle cx="24" cy="26" r="11" fill="#fff"/><circle cx="24" cy="26" r="8" fill="#204fbe"/><circle cx="26" cy="24" r="3" fill="#8acbff"/><path stroke="white" stroke-width="2.5" d="M36 18h3"/>',
 // Replies
 '<path d="M39 37l2 6-9-4c-20 2-19-23-2-23 14 0 18 14 9 21" fill="currentColor" opacity=".55"/><path d="M10 30 7 37l10-5C40 35 41 6 20 6 3 6-1 22 10 30" fill="currentColor"/><path d="M12 19h.1m6.9 0h.1m6.9 0h.1" stroke="white" stroke-width="4"/>',
 // Conversation
 '<path d="M7 27V21a17 17 0 0 1 34 0v6" stroke="currentColor" stroke-width="5" fill="none"/><rect x="4" y="21" width="13" height="20" rx="5" fill="currentColor"/><rect x="31" y="21" width="13" height="20" rx="5" fill="currentColor"/><path stroke="white" opacity=".47" stroke-width="3" d="M9 26v9m27-9v9"/>',
 // Announcement
 '<g transform="rotate(-16 24 24)"><path fill="#ad5b17" d="M10 27h9l3 13q-4 4-9 0Z"/><circle cx="36" cy="21" r="7" fill="#e56b14"/><path d="M10 13h8L36 5v32l-18-8H9q-8-8 1-16" fill="currentColor"/><path fill="#ffbc55" d="M18 13 36 5v32l-18-8Z"/><path d="M36 5v32" stroke="currentColor" stroke-width="5"/><path d="M15 14v14" stroke="#ffedc4" stroke-width="3"/></g>',
 // Pencil
 '<g transform="rotate(43 24 24)"><rect x="17" y="1" width="14" height="34" rx="4" fill="currentColor"/><path fill="#ffc99c" d="M17 34h14l-7 13Z"/><path fill="#543245" d="m21 41 3 6 3-6Z"/><path stroke="#fff" stroke-width="3" d="M17 10h14"/><path stroke="#fff" opacity=".45" stroke-width="3" d="M21 14v17"/></g>',
 // Document
 '<path d="M12 4h15l11 11v25q0 4-4 4H12q-4 0-4-4V8q0-4 4-4" fill="currentColor"/><path fill="white" opacity=".58" d="M27 4v8q0 3 3 3h8Z"/><path d="M15 21h16m-16 7h16m-16 7h10" stroke="white" stroke-width="3"/>',
 // Reading
 '<path fill="currentColor" d="M3 10q11-3 20 3v28Q14 36 3 38Zm42 0Q34 7 25 13v28q9-5 20-3Z"/><path fill="#fff" opacity=".28" d="M6 6q8-2 17 4v27q-8-5-17-4Z"/><path stroke="white" opacity=".8" stroke-width="2.6" d="m9 17 8 2m-8 6 8 2m14-8 8-2m-8 10 8-2"/>',
 // Vocabulary
 '<rect x="7" y="6" width="32" height="35" rx="5" fill="currentColor" opacity=".5" transform="rotate(-14 23 23)"/><g transform="rotate(8 25 25)"><rect x="10" y="9" width="33" height="34" rx="5" fill="currentColor"/><path stroke="white" fill="none" stroke-width="3.6" d="m19 34 7-17h1l7 17m-12-6h9"/></g>'
];
function art(i) {
 return `<span class="art tone${i}"><svg viewBox="0 0 48 48" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${illustrations[i-1]}</svg></span>`;
}
