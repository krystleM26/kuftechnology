import BlogPostTemplate from '@/components/BlogPostTemplate';
import { notFound } from 'next/navigation';
import { BlogStorage } from '@/lib/blogStorage';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BlogStorage.getPostBySlug(slug);

  if (!post || post.status !== 'published') {
    notFound();
  }

  return (
    <BlogPostTemplate
      title={post.title}
      excerpt={post.excerpt}
      content={post.content}
      category={post.category.name}
      date={new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}
      author={post.author.name}
      readTime={post.readTime}
      tags={post.tags.map(tag => tag.name)}
    />
  );
}
