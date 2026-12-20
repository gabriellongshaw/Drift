const space = (id, name, price, top, bottom, nebula, star) => ({ id: `world:${id}`, name, price, top, bottom, nebula, star });

export const WORLDS = [
  space('deep', 'Deep space', 0, '#0b1030', '#050816', ['#4338ca', '#0ea5e9', '#7c3aed'], '#ffffff'),
  space('nebula', 'Nebula', 80, '#2a0f4a', '#0d0620', ['#c026d3', '#6366f1', '#ec4899'], '#fde7ff'),
  space('supernova', 'Supernova', 80, '#3f1b12', '#180a06', ['#d9265c', '#d94a26', '#d9b226'], '#f8e7e2'),
  space('ionstorm', 'Ion storm', 95, '#12383f', '#061518', ['#26d99d', '#26bbd9', '#2653d9'], '#e2f4f8'),
  space('aurora', 'Aurora', 100, '#06262e', '#02090f', ['#10b981', '#06b6d4', '#84cc16'], '#d1fae5'),
  space('emeraldrift', 'Emerald rift', 105, '#123f29', '#06180f', ['#26d926', '#26d980', '#26cad9'], '#e2f8ed'),
  space('giant', 'Red giant', 120, '#3a0d0d', '#12040a', ['#ef4444', '#f97316', '#be185d'], '#ffe4d6'),
  space('ice', 'Ice belt', 120, '#0c2745', '#040d1c', ['#38bdf8', '#818cf8', '#22d3ee'], '#e0f2fe'),
  space('cobaltreach', 'Cobalt reach', 125, '#12203f', '#060c18', ['#26b5d9', '#265cd9', '#5926d9'], '#e2e9f8'),
  space('void', 'The void', 140, '#12121a', '#000000', ['#334155', '#475569', '#1e293b'], '#cbd5e1'),
  space('amberbelt', 'Amber belt', 145, '#3f2f12', '#181206', ['#d93e26', '#d99726', '#b2d926'], '#f8f0e2'),
  space('sunrise', 'Sunrise', 160, '#4a1d3d', '#150a1d', ['#fb923c', '#f472b6', '#facc15'], '#fff1e0'),
  space('violetgate', 'Violet gate', 165, '#29123f', '#0f0618', ['#2626d9', '#7f26d9', '#d926ca'], '#ede2f8'),
  space('rosecluster', 'Rose cluster', 195, '#3f1225', '#18060e', ['#d926ca', '#d92671', '#d94426'], '#f8e2eb'),
  space('galaxy', 'Galaxy core', 200, '#1b1147', '#06031a', ['#a78bfa', '#f0abfc', '#60a5fa'], '#ffffff'),
  space('tealhaze', 'Teal haze', 225, '#123f3c', '#061817', ['#26d971', '#26d9ca', '#267fd9'], '#e2f8f6'),
  space('solarflare', 'Solar flare', 260, '#3f2512', '#180e06', ['#d92635', '#d97126', '#d9d926'], '#f8ebe2'),
  space('quasar', 'Quasar', 300, '#39123f', '#160618', ['#6826d9', '#c126d9', '#d92688'], '#f5e2f8')
];