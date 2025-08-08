import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-teal-50 dark:from-slate-900 dark:to-slate-800">
      {/* Navigation */}
      <nav className="flex items-center justify-between p-6 max-w-6xl mx-auto">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">
            KUF Technologies
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors">
            About
          </a>
          <a href="#projects" className="text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors">
            Projects
          </a>
          <Link href="/blog" className="text-slate-600 hover:text-teal-600 dark:text-slate-300 dark:hover:text-teal-400 transition-colors">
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
      <main className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-slate-800 dark:text-slate-200">
            Clarity in
            <br />
            <span className="text-teal-600 dark:text-teal-400">Simplicity</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8">
            KUF Technologies brings clarity to complex problems through simple, elegant solutions.
          </p>
          <button className="bg-teal-600 text-white px-8 py-3 rounded-md text-lg font-medium hover:bg-teal-700 transition-colors shadow-sm hover:shadow-md">
            Learn More
          </button>
        </div>

        {/* About Section */}
        <section id="about" className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-200 mb-4">
              About KUF Technologies
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              We believe in the power of simplicity. Our mission is to create solutions that are both elegant and effective, 
              helping you focus on what matters most.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">
                Our Philosophy
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                At KUF Technologies, we understand that the best solutions are often the simplest ones. We strip away complexity 
                to reveal the core essence of what you need to succeed.
              </p>
              <ul className="space-y-3 text-slate-600 dark:text-slate-300">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  Clean, intuitive design
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  Focused functionality
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-teal-500 rounded-full mr-3"></span>
                  User-centered approach
                </li>
              </ul>
            </div>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg">
              <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h4 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                Innovation Through Simplicity
              </h4>
              <p className="text-slate-600 dark:text-slate-300">
                We innovate by removing unnecessary complexity, not by adding more features.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-200 mb-4">
              Our Projects
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Discover how we&apos;ve helped organizations achieve clarity through simple, elegant solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                Mobile App Redesign
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Simplified user experience for a leading fintech company, reducing complexity by 60%.
              </p>
              <span className="inline-block bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full text-sm">
                UX Design
              </span>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                Data Analytics Platform
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Streamlined dashboard that makes complex data insights accessible to everyone.
              </p>
              <span className="inline-block bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full text-sm">
                Analytics
              </span>
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-teal-600 dark:text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">
                E-commerce Optimization
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Simplified checkout process that increased conversion rates by 40%.
              </p>
              <span className="inline-block bg-teal-100 dark:bg-teal-900 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full text-sm">
                E-commerce
              </span>
            </div>
          </div>
        </section>

        {/* Blog Section */}
        <section id="blog" className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-200 mb-4">
              Latest Insights
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
              Thoughts, ideas, and perspectives on simplicity, clarity, and effective design.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <article className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <span className="text-sm text-teal-600 dark:text-teal-400 font-medium">Design</span>
                <span className="mx-2 text-slate-400">•</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">March 15, 2024</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-3">
                The Art of Simplification
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                How removing complexity can lead to better user experiences and more successful products.
              </p>
              <a href="#" className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium">
                Read more →
              </a>
            </article>

            <article className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <span className="text-sm text-teal-600 dark:text-teal-400 font-medium">Strategy</span>
                <span className="mx-2 text-slate-400">•</span>
                <span className="text-sm text-slate-500 dark:text-slate-400">March 10, 2024</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-3">
                Clarity in Communication
              </h3>
              <p className="text-slate-600 dark:text-slate-300 mb-4">
                Why clear communication is the foundation of successful projects and relationships.
              </p>
              <a href="#" className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium">
                Read more →
              </a>
            </article>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-teal-200 dark:border-slate-700 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl font-bold text-slate-800 dark:text-slate-200">KUF Technologies</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300">
                Bringing clarity to complex problems through simple, elegant solutions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-200">Company</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li><a href="#about" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">About</a></li>
                <li><a href="#projects" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Projects</a></li>
                <li><a href="#blog" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-200">Resources</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li><a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Support</a></li>
                <li><a href="#" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-800 dark:text-slate-200">Admin</h4>
              <ul className="space-y-2 text-slate-600 dark:text-slate-300">
                <li><a href="/admin" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Dashboard</a></li>
                <li><a href="/admin/blog" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Manage Blog</a></li>
                <li><a href="/admin/projects" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Manage Projects</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 mt-8 pt-8 text-center">
            <p className="text-slate-600 dark:text-slate-300">
              &copy; 2024 KUF Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
