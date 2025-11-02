import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useBlogBySlug } from '../hooks/useBlogs';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const { data: blog, isLoading, isError, error } = useBlogBySlug(slug);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="section max-w-4xl mx-auto">
        {isLoading && (
          <div className="text-center">
            <p className="text-gray-600">Loading...</p>
          </div>
        )}

        {isError && (
          <div className="text-center">
            <p className="text-red-600">Error: {error?.message}</p>
          </div>
        )}

        {blog && (
          <div>
            <Link to="/blogs" className="text-blue-600 hover:text-blue-700 font-semibold mb-8 inline-block">
              ← Back to Blogs
            </Link>

            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              {blog.title}
            </h1>

            <div className="flex flex-wrap gap-4 mb-8 text-gray-600">
              <span className="px-4 py-2 bg-blue-100 text-blue-600 rounded-full font-semibold">
                {blog.category}
              </span>
              <span>👁️ {blog.views} views</span>
              <span>📅 {new Date(blog.publishedAt).toLocaleDateString()}</span>
            </div>

            <p className="text-xl text-gray-600 mb-8">
              {blog.description}
            </p>

            <div className="prose max-w-none mb-8 whitespace-pre-wrap">
              {blog.content}
            </div>

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Tags
                </h3>
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Author */}
            <div className="border-t border-gray-200 pt-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-2xl">
                  👤
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {blog.author?.firstName} {blog.author?.lastName}
                  </p>
                  <p className="text-gray-600">
                    {blog.author?.email}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}
