import { Link } from 'react-router-dom';
import { useBlogs } from '../hooks/useBlogs';

export default function BlogsSection() {
  const { data, isLoading, isError } = useBlogs(1, 3);

  const blogs = data?.blogs || [];

  return (
    <section className="section bg-white">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Latest Blog Posts
        </h2>

        {isLoading && (
          <div className="text-center">
            <p className="text-gray-600">Loading blogs...</p>
          </div>
        )}

        {isError && (
          <div className="text-center">
            <p className="text-red-600">Error loading blogs</p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              {blogs.map((blog) => (
                <Link
                  key={blog.id}
                  to={`/blog/${blog.slug}`}
                  className="card group hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                    📄
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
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

            <div className="text-center">
              <Link to="/blogs" className="btn-primary">
                View All Blogs →
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
