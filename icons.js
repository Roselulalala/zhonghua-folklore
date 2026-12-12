const marks={
 bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4.5L6 21Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5.5 5.5"/>',
 shuffle:'<path d="M3.8 10A8.4 8.4 0 0 1 19 7.5l1.6 2.2m0-5.7v5.7h-5.7m5.3 4.3A8.4 8.4 0 0 1 5 16.5l-1.6-2.2M3.4 20v-5.7h5.7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M7 5h14M7 12h14M7 19h14M3 5h.4M3 12h.4M3 19h.4"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
 location:'<path d="M19 10q0 4-7 11-7-7-7-11a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 link:'<path d="m10 8 3.5-3.5a4.3 4.3 0 0 1 6 6L16 14M8 10l-3.5 3.5a4.3 4.3 0 0 0 6 6L14 16m-5-1 6-6"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H3v13h2"/>'
};
export const icon=key=>'<svg viewBox="0 0 24 24" class="icon" aria-hidden="true">'+marks[key]+'</svg>';
// Nine small ornaments in the manner of single-colour woodcut linework.
const pictures=[
 '<path d="M17 6h14v4H17zM24 2v4M17 35h14v3H17zM24 38v7m-3-5v4m6-4v4"/><path class="tint" d="M17 10Q4 13 7 26q1 7 10 9h14q9-2 10-9 3-13-10-16Z"/><path d="M18 10c-8 8-8 17 0 25m12-25c8 8 8 17 0 25M7 18h34M7 28h34M24 10v25M18 19v8m12-8v8"/>',
 '<path class="tint" d="M24 13Q15 3 9 9q-6 7 7 13L5 33l11 1 1 10 7-11 7 11 1-10 11-1-11-11Q45 16 39 9q-6-6-15 4Z"/><path d="M24 13v18m0-13-8-5q-9-3-3 3l8 4m3-2 8-5q9-3 3 3l-8 4m-11 2 8 8 8-8m-15 6-4 3m18-3 4 3M21 6h6"/><circle cx="24" cy="22.5" r="4"/>',
 '<path class="tint" d="M7 23 17 13h14l10 10-17-2Z"/><path d="M24 3v4M11 9q13 3 26 0M3 19q14 0 21-13 7 13 21 13-3 5-21 5T3 19ZM10 23v15m5-14v14m18-14v14m5-15v15M7 38h34v3H7zm13 0V28h8v10m-4-10v10M4 44h40M11 27h4m18 0h4"/>',
 '<path class="tint" d="M5 7q9 5 19 0 10 5 19 0-3 7-3 14 0 13-16 23Q8 34 8 21 8 14 5 7Z"/><path d="M7 11q11 0 17 12 6-12 17-12M11 18l8 6q-9 2-8-6Zm26 0-8 6q9 2 8-6ZM18 34q6-5 12 0-6 6-12 0Zm6-26v8m-8 10-3 4m19-4 3 4M22 27h4m-6-13 4 4 4-4"/>',
 '<path class="tint" d="M16 5h16v3c-10 11 16 13 6 28l-5 5H15l-5-5C0 21 26 19 16 8Z"/><path d="M16 8h16m-13 5h10m-17 7h24m-26 3h28M10 35h28M14 38h20M15 41v3h18v-3M8 31q12 1 16-6 4 7 16 6M21 31q3-4 6 0-3 4-6 0Z"/>',
 '<path class="tint" d="M4 18Q16 6 24 6t20 12L24 43Z"/><path d="M4 18Q24-5 44 18L21 45m6 0L4 18M11 26q13-13 26 0M13 10l13 34m9-34L22 44M24 6v36M7 17l18 26m16-26L23 43"/>',
 '<path class="tint" d="M7 25v16h34V25L24 12Z"/><path d="M4 22Q15 18 24 6q9 12 20 16l-5 2-15-12-15 12-5-2ZM7 22v19h34V22M4 42h40M18 41V26h12v15m-6-15v15m-17-9h7v-6H7m34 6h-7v-6h7M12 9v9M9 8h6M21 21h6"/>',
 '<path class="tint" d="M24 4Q12 4 4 15l20 18 20-18Q36 4 24 4Z"/><path d="M24 4v29M4 15q10 6 20-1 10 7 20 1M9 19 6 29l7-3m26-7 3 10-7-3M24 33q10 3 3 7-4 2-3 5M16 6l8 8 8-8M17 18l7 10 7-10"/><circle cx="13" cy="13" r="2"/><circle cx="35" cy="13" r="2"/>',
 '<path d="M4 43Q21 20 39 7M19 42q9-6 13-15M7 38q-4-12 6-19-1 10-6 19Zm6-7q9-1 15-9-12 2-15 9ZM17 26q-3-12 5-17 2 8-5 17Zm6-6q-1-11 7-15 1 10-7 15Zm6-6q3-11 14-11-3 9-14 11Zm0 1q9 4 15-2-6-3-15 2Zm-6 6q8 4 15-2-7-3-15 2ZM14 43q5-9 14-10-5 8-14 10Z"/>'
];
export const illustration=i=>'<svg class="ornament" viewBox="0 0 48 48" aria-hidden="true">'+pictures[i]+'</svg>';
