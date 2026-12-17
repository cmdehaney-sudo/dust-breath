export const SECTIONS = ['Sport', 'Culture', 'Music', 'Life', 'Faith', 'Stories'];
export const SERIES = [
  { n: 'Faith Fuel', p: 'Sport', d: 'Athletes on what holds when the game is taken away.' },
  { n: 'Look Again', p: 'Culture', d: 'The data, the trend, the headline. Then the second look.' },
  { n: 'Behold', p: 'Music', d: 'Sound, worship and the songs that shape what we believe.' },
  { n: 'Good Question', p: 'Faith', d: 'The questions your group chat argues about, taken seriously.' },
  { n: 'The Big Read', p: 'Life', d: 'Long, reported, worth the time.' },
  { n: 'D+B Originals', p: 'Stories', d: 'People, places and grace, told first here.' },
  { n: 'Red Letters', p: 'Life', d: 'Real life, read through what Jesus actually said.' },
  { n: 'Salt', p: 'Culture', d: 'Christians in public life, and what they do differently.' },
];
export const TAGLINE = 'Made of dust. Given breath.';

// The page network. Add each account's link once it exists; a page shows in the footer only when it has at least one link.
export const PAGES = [
  { n: 'D+B Sport', d: 'Faith moments in sport.', links: [] },
  { n: 'D+B Look Again', d: 'Culture, second look.', links: [] },
  { n: 'D+B Breath', d: 'Thirty seconds of calm.', links: [] },
];
// e.g. links: [{ label: 'Instagram', url: 'https://www.instagram.com/<handle>/' }, { label: 'TikTok', url: 'https://www.tiktok.com/@<handle>' }]
export const ABOUT = 'An independent Christian publication for culture, faith and the human experience. London-born, read everywhere.';
// Layout preview only (/preview). Never real stories.
export const SAMPLE = [
  { id: 's1', date: '2026-12-11', title: 'Sample lead headline set in heavy condensed caps', summary: 'A one-line standfirst sits here, saying why this story matters now.', pillar: 'Sport', series: 'Faith Fuel', scripture: 'Philippians 3:7–9', source: 'Source name' },
  { id: 's2', date: '2026-12-11', title: 'Sample culture story headline', summary: 'Standfirst for a culture piece.', pillar: 'Culture', series: 'Look Again', scripture: 'Luke 2:25–32', source: 'Source name' },
  { id: 's3', date: '2026-12-11', title: 'Sample music story headline', summary: 'Standfirst for a music piece.', pillar: 'Music', series: 'Behold', source: 'Source name' },
  { id: 's4', date: '2026-12-10', title: 'Sample life story headline', summary: 'Standfirst for a life piece.', pillar: 'Life', series: 'Unassigned', source: 'Source name' },
  { id: 's5', date: '2026-12-10', title: 'Sample faith story headline', summary: 'Standfirst for a faith piece.', pillar: 'Faith', series: 'Good Question', source: 'Source name' },
  { id: 's6', date: '2026-12-10', title: 'Sample stories headline', summary: 'Standfirst for a people story.', pillar: 'Stories', series: 'D+B Originals', source: 'Source name' },
  { id: 's7', date: '2026-12-09', title: 'Another sample sport headline', summary: 'Standfirst for a sport piece.', pillar: 'Sport', series: 'Faith Fuel', source: 'Source name' },
  { id: 's8', date: '2026-12-09', title: 'Another sample culture headline', summary: 'Standfirst for a culture piece.', pillar: 'Culture', series: 'The Big Read', source: 'Source name' },
];

// Masthead. Shown on the About and Masthead pages and in structured data.
export const MASTHEAD = [
  { role: 'Editor', name: 'L Kabia' },
];
export const EDITOR = MASTHEAD[0].name;
