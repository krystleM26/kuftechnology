import { NextRequest, NextResponse } from 'next/server';
import { BlogStorage, BlogPost } from '@/lib/blogStorage';

// GET /api/posts - Get all posts or published posts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const tag = searchParams.get('tag');
    const limit = searchParams.get('limit');

    let posts: BlogPost[];

    if (status === 'all') {
      posts = BlogStorage.getAllPosts();
    } else {
      posts = BlogStorage.getPublishedPosts();
    }

    // Filter by category
    if (category) {
      posts = posts.filter(post => post.category.slug === category);
    }

    // Filter by tag
    if (tag) {
      posts = posts.filter(post => 
        post.tags.some(postTag => postTag.slug === tag)
      );
    }

    // Limit results
    if (limit) {
      posts = posts.slice(0, parseInt(limit));
    }

    // Sort by published date (newest first)
    posts.sort((a, b) => {
      const dateA = new Date(a.publishedAt || a.createdAt);
      const dateB = new Date(b.publishedAt || b.createdAt);
      return dateB.getTime() - dateA.getTime();
    });

    return NextResponse.json({
      success: true,
      data: posts,
      count: posts.length
    });
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

// POST /api/posts - Create a new post
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['title', 'content', 'excerpt', 'author', 'category'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    // Generate slug if not provided
    if (!body.slug) {
      body.slug = BlogStorage.generateSlug(body.title);
    }

    // Set default values
    const postData = {
      title: body.title,
      slug: body.slug,
      content: body.content,
      excerpt: body.excerpt,
      author: body.author,
      status: body.status || 'draft',
      publishedAt: body.status === 'published' ? new Date().toISOString() : undefined,
      category: body.category,
      tags: body.tags || [],
      featuredImage: body.featuredImage,
      seo: body.seo || {},
      readTime: body.readTime || '5 min read'
    };

    const newPost = BlogStorage.createPost(postData);

    return NextResponse.json({
      success: true,
      data: newPost,
      message: 'Post created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create post' },
      { status: 500 }
    );
  }
}
