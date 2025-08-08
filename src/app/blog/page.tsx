import Link from "next/link";
import { BlogStorage } from "@/lib/blogStorage";

export default function BlogPage() {
  const blogPosts = BlogStorage.getPublishedPosts();
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-teal-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-6xl mx-auto">
        <div className="flex items-center space-x-2">
          <Link href="/" className="text-2xl font-bold text-slate-800 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
            KUF Technologies
          </Link>
          <span className="text-slate-400">/ Blog</span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/#about" className="text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors">
            About
          </Link>
          <Link href="/#projects" className="text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors">
            Projects
          </Link>
          <Link href="/blog" className="text-teal-600 dark:text-teal-400 font-medium">
            Blog
          </Link>
          <Link href="/admin" className="text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors">
            Admin
          </Link>
        </div>
        <button className="bg-teal-600 dark:bg-teal-400 text-white dark:text-slate-800 px-4 py-2 rounded-md hover:bg-teal-700 dark:hover:bg-teal-300 transition-colors shadow-sm">
          Get Started
        </button>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-slate-200 mb-4">
            Latest Insights
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Thoughts, ideas, and perspectives on simplicity, clarity, and effective design.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <span className="text-sm text-teal-600 dark:text-teal-400 font-medium bg-teal-50 dark:bg-teal-900/20 px-3 py-1 rounded-full">
                  {post.category.name}
                </span>
                <span className="mx-3 text-slate-400">•</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
                <span className="mx-3 text-slate-400">•</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">{post.readTime}</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-3">
                <Link href={`/blog/${post.slug}`} className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                  {post.title}
                </Link>
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-4 text-lg">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <Link 
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors"
                >
                  Read more →
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <div className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  {post.viewCount} views
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-2">
              Stay Updated
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Get the latest insights and articles delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 dark:bg-slate-700 dark:text-slate-200"
              />
              <button className="bg-teal-600 text-white px-6 py-2 rounded-md hover:bg-teal-700 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
