import { redirect } from 'next/navigation';
import { categories, getCategoryBySlug } from '@/data/support';

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category || category.articles.length === 0) {
    redirect('/support');
  }
  redirect(`/support/${category.slug}/${category.articles[0].slug}`);
}
