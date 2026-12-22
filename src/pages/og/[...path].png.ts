import type { APIRoute } from 'astro';
import { site } from '../../config';
import { getPosts, type Post } from '../../lib/blog';
import { renderOgImage, type OgCard } from '../../lib/og';
import { ui, type Lang } from '../../i18n/ui';

export async function getStaticPaths() {
  const cards: { path: string; card: OgCard }[] = [];

  for (const lang of ['en', 'es'] as Lang[]) {
    cards.push({
      path: `home-${lang}`,
      card: {
        eyebrow: ui[lang]['hero.role'],
        title: site.name,
        subtitle: ui[lang]['hero.tagline'],
      },
    });
    cards.push({
      path: `blog-${lang}`,
      card: {
        eyebrow: `${ui[lang]['nav.writing']} · ${ui[lang]['hero.role']}`,
        title: ui[lang]['blog.metaTitle'],
        subtitle: ui[lang]['blog.description'],
      },
    });
  }

  const posts: Post[] = await getPosts();
  for (const post of posts) {
    cards.push({
      path: `blog/${post.id}`,
      card: {
        eyebrow: `${post.data.date.getUTCFullYear()}.${String(post.data.date.getUTCMonth() + 1).padStart(2, '0')} · ${site.name}`,
        title: post.data.title,
        subtitle: post.data.description,
        tags: post.data.tags,
      },
    });
  }

  return cards.map(({ path, card }) => ({ params: { path }, props: { card } }));
}

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props.card as OgCard);
  return new Response(new Uint8Array(png), {
    headers: { 'Content-Type': 'image/png' },
  });
};
