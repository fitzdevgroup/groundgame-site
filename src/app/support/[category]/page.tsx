import { redirect } from 'next/navigation';
import { categories, getCategoryBySlug } from '@/data/support';

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const category = getCategoryBySlug(params.category);
  if (!category || category.articles.length === 0) {
    redirect('/support');
  }
  redirect(`/support/${category.slug}/${category.articles[0].slug}`);
}
