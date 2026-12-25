import { getCollection } from 'astro:content';

export const site = {
  name: 'Mohammad Khan',
  description:
    'Mohammad Khan is a software engineering manager in New York City, writing about leadership, technology and lessons learned.',
  analyticsId: 'G-XPHDX42PRG',
  contactUrl: 'https://www.linkedin.com/in/mohammad-i-khan/',
  profiles: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/mohammad-i-khan/' },
    { name: 'GitHub', url: 'https://github.com/mkhan117' },
    { name: 'X', url: 'https://x.com/M_Khan' },
  ],
};

/** Published posts, newest first. Drafts show only in local development. */
export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
