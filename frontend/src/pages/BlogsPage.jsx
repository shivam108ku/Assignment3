import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useBlogs } from '../hooks/useBlogs';

export default function BlogsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError } = useBlogs(page, 10);

  const blogs = data?.blogs || [];
  const pagination = data?.pagination || {};

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="section bg-gradient-to-r from-slate-50 to-blue-50">
        <div className="container mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 text-center mb-12">
            Our Blogs
          </h1>

          {isLoading && (
            <div className="text-center">
              <p className="text-gray-600">Loading...</p>
            </div>
          )}

          {isError && (
            <div className="text-center">
              <p className="text-red-600">Error loading blogs</p>
            </div>
          )}

          {!isLoading && !isError && (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {blogs.map((blog) => (
                  <Link
                    key={blog.id}
                    to={`/blog/${blog.slug}`}
                    className="card group hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition line-clamp-2">
                      {blog.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {blog.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                        {blog.category}
                      </span>
                      <span className="text-gray-500 text-sm">
                        👁️ {blog.views}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex justify-center items-center gap-4">
                  <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Previous
                  </button>
                  <span className="text-gray-600 font-semibold">
                    Page {page} of {pagination.pages}
                  </span>
                  <button
                    disabled={page === pagination.pages}
                    onClick={() => setPage(page + 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
