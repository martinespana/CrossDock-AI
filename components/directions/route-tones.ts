// Indigo ('anil') is the chosen base for Direction B; the other tones stay reachable with ?tone= for reference.
const routeTones = ['anil', 'original', 'miel', 'trigo', 'concreto', 'asfalto', 'lima'];

// Only reviewed tone ids reach the DOM; query values are never interpolated into CSS.
export const routeToneBootstrap = `(()=>{const t=new URLSearchParams(location.search).get('tone');document.documentElement.dataset.tone=${JSON.stringify(routeTones)}.includes(t)?t:'anil'})()`;
