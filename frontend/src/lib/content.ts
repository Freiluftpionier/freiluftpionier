import { getCollection, type CollectionEntry } from 'astro:content';

function sortByPublishedDate<T extends CollectionEntry<'blog'>>(entries: T[]) {
  return [...entries].sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getAllTours() {
  return getCollection('tours');
}

export async function getFeaturedTours() {
  const tours = await getCollection('tours');
  return tours.filter((tour) => tour.data.featured);
}

export async function getBlogPosts() {
  return sortByPublishedDate(await getCollection('blog'));
}

export async function getTips() {
  return getCollection('tips');
}

export async function getOffers() {
  return getCollection('offers');
}

export async function getOfferBySlug(slug: string) {
  const offers = await getCollection('offers');
  return offers.find((offer) => offer.slug === slug);
}

export async function getRelatedTours(slugs: string[]) {
  if (slugs.length === 0) {
    return [];
  }

  const tours = await getCollection('tours');
  return tours.filter((tour) => slugs.includes(tour.slug));
}
