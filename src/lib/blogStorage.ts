import fs from 'fs';
import path from 'path';

// Blog post interface matching WordPress-like structure
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: {
    id: string;
    name: string;
    email?: string;
    avatar?: string;
  };
  status: 'draft' | 'published' | 'private' | 'trash';
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  tags: Array<{
    id: string;
    name: string;
    slug: string;
  }>;
  featuredImage?: {
    url: string;
    alt: string;
    caption?: string;
  };
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    focusKeyword?: string;
  };
  readTime: string;
  viewCount: number;
  commentCount: number;
}

// Categories interface
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  parentId?: string;
  postCount: number;
}

// Tags interface
export interface Tag {
  id: string;
  name: string;
  slug: string;
  description?: string;
  postCount: number;
}

// Blog storage class
export class BlogStorage {
  private static dataDir = path.join(process.cwd(), 'data');
  private static postsFile = path.join(this.dataDir, 'posts.json');
  private static categoriesFile = path.join(this.dataDir, 'categories.json');
  private static tagsFile = path.join(this.dataDir, 'tags.json');

  // Initialize storage directories and files
  static init() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }

    // Initialize posts file
    if (!fs.existsSync(this.postsFile)) {
      fs.writeFileSync(this.postsFile, JSON.stringify(this.getDefaultPosts(), null, 2));
    }

    // Initialize categories file
    if (!fs.existsSync(this.categoriesFile)) {
      fs.writeFileSync(this.categoriesFile, JSON.stringify(this.getDefaultCategories(), null, 2));
    }

    // Initialize tags file
    if (!fs.existsSync(this.tagsFile)) {
      fs.writeFileSync(this.tagsFile, JSON.stringify(this.getDefaultTags(), null, 2));
    }
  }

  // Get all posts
  static getAllPosts(): BlogPost[] {
    try {
      const data = fs.readFileSync(this.postsFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading posts:', error);
      return [];
    }
  }

  // Get published posts only
  static getPublishedPosts(): BlogPost[] {
    return this.getAllPosts().filter(post => post.status === 'published');
  }

  // Get post by slug
  static getPostBySlug(slug: string): BlogPost | null {
    const posts = this.getAllPosts();
    return posts.find(post => post.slug === slug) || null;
  }

  // Get post by ID
  static getPostById(id: string): BlogPost | null {
    const posts = this.getAllPosts();
    return posts.find(post => post.id === id) || null;
  }

  // Create new post
  static createPost(postData: Omit<BlogPost, 'id' | 'createdAt' | 'updatedAt' | 'viewCount' | 'commentCount'>): BlogPost {
    const posts = this.getAllPosts();
    const newPost: BlogPost = {
      id: this.generateId(),
      ...postData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      viewCount: 0,
      commentCount: 0
    };

    posts.push(newPost);
    this.savePosts(posts);
    return newPost;
  }

  // Update post
  static updatePost(id: string, updates: Partial<BlogPost>): BlogPost | null {
    const posts = this.getAllPosts();
    const index = posts.findIndex(post => post.id === id);
    
    if (index === -1) return null;

    posts[index] = {
      ...posts[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    this.savePosts(posts);
    return posts[index];
  }

  // Delete post
  static deletePost(id: string): boolean {
    const posts = this.getAllPosts();
    const filteredPosts = posts.filter(post => post.id !== id);
    
    if (filteredPosts.length === posts.length) return false;
    
    this.savePosts(filteredPosts);
    return true;
  }

  // Get posts by category
  static getPostsByCategory(categorySlug: string): BlogPost[] {
    return this.getPublishedPosts().filter(post => post.category.slug === categorySlug);
  }

  // Get posts by tag
  static getPostsByTag(tagSlug: string): BlogPost[] {
    return this.getPublishedPosts().filter(post => 
      post.tags.some(tag => tag.slug === tagSlug)
    );
  }

  // Categories CRUD
  static getAllCategories(): Category[] {
    try {
      const data = fs.readFileSync(this.categoriesFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading categories:', error);
      return [];
    }
  }

  static createCategory(categoryData: Omit<Category, 'id' | 'postCount'>): Category {
    const categories = this.getAllCategories();
    const newCategory: Category = {
      id: this.generateId(),
      ...categoryData,
      postCount: 0
    };

    categories.push(newCategory);
    this.saveCategories(categories);
    return newCategory;
  }

  // Tags CRUD
  static getAllTags(): Tag[] {
    try {
      const data = fs.readFileSync(this.tagsFile, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error('Error reading tags:', error);
      return [];
    }
  }

  static createTag(tagData: Omit<Tag, 'id' | 'postCount'>): Tag {
    const tags = this.getAllTags();
    const newTag: Tag = {
      id: this.generateId(),
      ...tagData,
      postCount: 0
    };

    tags.push(newTag);
    this.saveTags(tags);
    return newTag;
  }

  // Utility methods
  private static savePosts(posts: BlogPost[]) {
    fs.writeFileSync(this.postsFile, JSON.stringify(posts, null, 2));
  }

  private static saveCategories(categories: Category[]) {
    fs.writeFileSync(this.categoriesFile, JSON.stringify(categories, null, 2));
  }

  private static saveTags(tags: Tag[]) {
    fs.writeFileSync(this.tagsFile, JSON.stringify(tags, null, 2));
  }

  private static generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private static slugify(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  }

  // Generate slug from title
  static generateSlug(title: string): string {
    return this.slugify(title);
  }

  // Default data
  private static getDefaultPosts(): BlogPost[] {
    return [
      {
        id: '1',
        title: 'The Art of Simplification',
        slug: 'art-of-simplification',
        content: `In today's fast-paced digital world, complexity is often seen as a sign of sophistication. But what if the opposite is true? What if the most sophisticated solutions are actually the simplest ones?

At KUF Technologies, we've learned that the best user experiences come from stripping away unnecessary complexity and focusing on what truly matters. This philosophy has guided our approach to design and development for years.

## Why Simplicity Matters

When users interact with your product, they shouldn't have to think about how to use it. The interface should be intuitive, the navigation should be clear, and the functionality should be obvious. This is what we call "clarity in simplicity."

### The Benefits of Simple Design

- **Faster Learning**: Users can understand and use your product immediately
- **Reduced Errors**: Fewer options mean fewer opportunities for mistakes
- **Better Performance**: Simpler code is often faster and more reliable
- **Increased Satisfaction**: Users appreciate products that just work

## Our Approach

We start every project by asking: "What is the core problem we're trying to solve?" Then we build the simplest solution that addresses that problem effectively. We don't add features unless they're absolutely necessary.

This approach has led to some of our most successful projects, including the mobile app redesign that reduced complexity by 60% while improving user satisfaction scores.

## Conclusion

Simplicity isn't about removing features—it's about removing unnecessary complexity. It's about creating products that are both powerful and easy to use. This is the art of simplification, and it's what drives everything we do at KUF Technologies.`,
        excerpt: 'How removing complexity can lead to better user experiences and more successful products.',
        author: {
          id: '1',
          name: 'KUF Team',
          email: 'team@kuftechnologies.com'
        },
        status: 'published',
        publishedAt: '2024-03-15T10:00:00Z',
        createdAt: '2024-03-15T09:00:00Z',
        updatedAt: '2024-03-15T10:00:00Z',
        category: {
          id: '1',
          name: 'Design',
          slug: 'design'
        },
        tags: [
          { id: '1', name: 'Design', slug: 'design' },
          { id: '2', name: 'Simplicity', slug: 'simplicity' },
          { id: '3', name: 'UX', slug: 'ux' }
        ],
        seo: {
          metaTitle: 'The Art of Simplification - KUF Technologies',
          metaDescription: 'Learn how removing complexity can lead to better user experiences and more successful products.',
          focusKeyword: 'simplification'
        },
        readTime: '5 min read',
        viewCount: 245,
        commentCount: 8
      },
      {
        id: '2',
        title: 'Clarity in Communication',
        slug: 'clarity-in-communication',
        content: `Clear communication is the cornerstone of any successful project. Whether you're working with clients, team members, or stakeholders, the ability to convey ideas clearly and effectively can make the difference between success and failure.

## The Importance of Clear Communication

In the world of technology and design, miscommunication can lead to costly mistakes, missed deadlines, and frustrated clients. That's why we prioritize clear communication in everything we do.

### Key Principles

1. **Be Direct**: Say what you mean and mean what you say
2. **Use Simple Language**: Avoid jargon and technical terms when possible
3. **Listen Actively**: Communication is a two-way street
4. **Provide Context**: Help others understand the "why" behind decisions

## Communication in Practice

At KUF Technologies, we've developed a communication framework that ensures everyone is on the same page. This includes regular check-ins, clear documentation, and transparent project management.

The results speak for themselves: our projects are delivered on time, within budget, and exceed expectations. This is largely due to our commitment to clear, consistent communication throughout the entire process.`,
        excerpt: 'Why clear communication is the foundation of successful projects and relationships.',
        author: {
          id: '1',
          name: 'KUF Team',
          email: 'team@kuftechnologies.com'
        },
        status: 'published',
        publishedAt: '2024-03-10T14:00:00Z',
        createdAt: '2024-03-10T13:00:00Z',
        updatedAt: '2024-03-10T14:00:00Z',
        category: {
          id: '2',
          name: 'Strategy',
          slug: 'strategy'
        },
        tags: [
          { id: '4', name: 'Communication', slug: 'communication' },
          { id: '5', name: 'Strategy', slug: 'strategy' },
          { id: '6', name: 'Leadership', slug: 'leadership' }
        ],
        seo: {
          metaTitle: 'Clarity in Communication - KUF Technologies',
          metaDescription: 'Discover why clear communication is the foundation of successful projects and relationships.',
          focusKeyword: 'communication'
        },
        readTime: '4 min read',
        viewCount: 189,
        commentCount: 12
      }
    ];
  }

  private static getDefaultCategories(): Category[] {
    return [
      { id: '1', name: 'Design', slug: 'design', description: 'Design principles and best practices', postCount: 1 },
      { id: '2', name: 'Strategy', slug: 'strategy', description: 'Business and project strategy insights', postCount: 1 },
      { id: '3', name: 'Technology', slug: 'technology', description: 'Latest tech trends and innovations', postCount: 0 },
      { id: '4', name: 'UX Design', slug: 'ux-design', description: 'User experience design methodologies', postCount: 0 }
    ];
  }

  private static getDefaultTags(): Tag[] {
    return [
      { id: '1', name: 'Design', slug: 'design', postCount: 1 },
      { id: '2', name: 'Simplicity', slug: 'simplicity', postCount: 1 },
      { id: '3', name: 'UX', slug: 'ux', postCount: 1 },
      { id: '4', name: 'Communication', slug: 'communication', postCount: 1 },
      { id: '5', name: 'Strategy', slug: 'strategy', postCount: 1 },
      { id: '6', name: 'Leadership', slug: 'leadership', postCount: 1 }
    ];
  }
}

// Initialize storage on import
BlogStorage.init();
