import type { MarkdownInstance } from 'astro';

interface BlogFrontmatter {
  title: string;
  monat: string;
  titelbild: string;
  auszug: string;
  bilder: { src: string; alt: string }[];
}

const artikel = import.meta.glob<MarkdownInstance<BlogFrontmatter>>('./content/blog/*.md', { eager: true });
const monatsformat = new Intl.DateTimeFormat('de-DE', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const beitraege = Object.entries(artikel)
  .map(([path, page]) => ({
    ...page.frontmatter,
    slug: path.slice('./content/blog/'.length, -'.md'.length),
    render: page.compiledContent,
  }))
  .sort((a, b) => b.monat.localeCompare(a.monat));

export function blogMonat(monat: string) {
  return monatsformat.format(new Date(`${monat}-01T00:00:00Z`));
}
