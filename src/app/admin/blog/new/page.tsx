'use client';

import BlogPostEditor from '@/components/BlogPostEditor';
import { useRouter } from 'next/navigation';

interface BlogPostData {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  tags: string[];
}

export default function NewBlogPost() {
  const router = useRouter();

  const handlePublish = async (data: BlogPostData) => {
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          status: 'published',
          category: {
            id: '1', // You can enhance this to select from available categories
            name: data.category,
            slug: data.category.toLowerCase().replace(/\s+/g, '-')
          },
          author: {
            id: '1',
            name: data.author
          },
          tags: data.tags.map((tag, index) => ({
            id: `tag-${index}`,
            name: tag,
            slug: tag.toLowerCase().replace(/\s+/g, '-')
          }))
        })
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Blog post published successfully!');
        router.push('/admin');
      } else {
        alert('Error publishing blog post: ' + result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error publishing blog post');
    }
  };

  const handleDraft = async (data: BlogPostData) => {
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          status: 'draft',
          category: {
            id: '1',
            name: data.category,
            slug: data.category.toLowerCase().replace(/\s+/g, '-')
          },
          author: {
            id: '1',
            name: data.author
          },
          tags: data.tags.map((tag, index) => ({
            id: `tag-${index}`,
            name: tag,
            slug: tag.toLowerCase().replace(/\s+/g, '-')
          }))
        })
      });

      const result = await response.json();
      
      if (result.success) {
        alert('Draft saved successfully!');
      } else {
        alert('Error saving draft: ' + result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error saving draft');
    }
  };

  return (
    <BlogPostEditor
      onPublish={handlePublish}
      onDraft={handleDraft}
    />
  );
}
