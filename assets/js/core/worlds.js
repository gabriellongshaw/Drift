const space = (id, name, price, top, bottom, nebula, star) => ({ id: `world:${id}`, name, price, top, bottom, nebula, star });

export const WORLDS = [
  space('deep', 'Deep space', 0, '#0b1030', '#050816', ['#4338ca', '#0ea5e9', '#7c3aed'], '#ffffff'),
  space('nebula', 'Nebula', 80, '#2a0f4a', '#0d0620', ['#c026d3', '#6366f1', '#ec4899'], '#fde7ff'),
  space('aurora', 'Aurora', 100, '#06262e', '#02090f', ['#10b981', '#06b6d4', '#84cc16'], '#d1fae5'),
  space('giant', 'Red giant', 120, '#3a0d0d', '#12040a', ['#ef4444', '#f97316', '#be185d'], '#ffe4d6'),
  space('ice', 'Ice belt', 120, '#0c2745', '#040d1c', ['#38bdf8', '#818cf8', '#22d3ee'], '#e0f2fe'),
  space('void', 'The void', 140, '#12121a', '#000000', ['#334155', '#475569', '#1e293b'], '#cbd5e1'),
  space('sunrise', 'Sunrise', 160, '#4a1d3d', '#150a1d', ['#fb923c', '#f472b6', '#facc15'], '#fff1e0'),
  space('galaxy', 'Galaxy core', 200, '#1b1147', '#06031a', ['#a78bfa', '#f0abfc', '#60a5fa'], '#ffffff')
];