import rss from '@astrojs/rss';
import { STORIES } from '../lib/util.js';
export function GET(context) {
  return rss({
    title: 'DUST + BREATH',
    description: 'Made of dust. Given breath. Stories worth your attention.',
    site: context.site,
    items: STORIES.map((s) => ({ title: s.title, description: s.summary, pubDate: new Date(s.date + 'T08:00:00Z'), link: `/story/${s.id}/`, categories: [s.pillar] })),
  });
}
