import { useState } from "react";
import bg from "../../assets/images/new.jpg";


const CATEGORIES = [
  "All",
  "Education",
  "Healthcare",
  "Economic Development",
  "Water & Sanitation",
];

const ARTICLES = [
  {
    id: 1,
    category: "Education",
    title: "New Education Center Opens in Rural Kenya",
    date: "June 15, 2026",
    excerpt:
      "A new learning facility brings quality education access to over 500 children in the region.",
    image: "https://picsum.photos/seed/education-center/640/420",
  },
  {
    id: 2,
    category: "Healthcare",
    title: "Mobile Health Clinics Reach Remote Villages",
    date: "June 10, 2026",
    excerpt:
      "Our mobile health teams are bringing essential checkups and care directly to underserved communities.",
    image: "https://picsum.photos/seed/healthcare-visit/640/420",
  },
  {
    id: 3,
    category: "Economic Development",
    title: "Microloan Program Empowers Local Entrepreneurs",
    date: "June 5, 2026",
    excerpt:
      "Small business grants are helping families build sustainable income and break the cycle of poverty.",
    image: "https://picsum.photos/seed/econ-dev-team/640/420",
  },
  {
    id: 4,
    category: "Water & Sanitation",
    title: "Clean Water Wells Transform Daily Life",
    date: "May 28, 2026",
    excerpt:
      "New wells cut water collection time from hours to minutes, freeing children to attend school.",
    image: "https://picsum.photos/seed/water-well/640/420",
  },
];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  const filtered =
    activeCategory === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === activeCategory);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex items-center bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      >
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 md:px-10 w-full -mt-50">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            News & Updates
          </h1>
          <p className="mt-3 md:mt-4 max-w-2xl text-base sm:text-lg text-emerald-50">
            Stay informed about our latest projects, success stories, and the
            impact we're making in communities around the world.
          </p>
        </div>
      </section>

      {/* Filter pills */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex flex-wrap gap-2 sm:gap-3">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-emerald-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Cards */}
      <section className="px-4 sm:px-6 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map((post) => (
            <article
              key={post.id}
              className="group bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-44 sm:h-52 md:h-60 lg:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-emerald-600 text-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs md:text-sm font-semibold">
                  {post.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-5 md:p-6">
                <p className="text-xs sm:text-sm text-slate-500 mb-2 sm:mb-3">
                  📅 {post.date}
                </p>

                <h3 className="text-base md:text-lg font-bold text-slate-900 mb-2 sm:mb-3 line-clamp-1">
                  {post.title}
                </h3>

                <p className="text-slate-600 text-sm md:text-base leading-6 sm:leading-7 line-clamp-2">
                  {post.excerpt}
                </p>

                <button
                  onClick={() => setSelectedPost(post)}
                  className="inline-flex items-center mt-4 sm:mt-5 text-sm sm:text-base text-emerald-600 font-semibold hover:text-emerald-700"
                >
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Selected post modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-48 sm:h-64 md:h-96 object-cover"
            />
            <div className="p-4 sm:p-6">
              <p className="text-sm text-slate-500 mb-2">
                📅 {selectedPost.date}
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-3">
                {selectedPost.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-6 sm:leading-7">
                {selectedPost.excerpt}
              </p>
              <button
                onClick={() => setSelectedPost(null)}
                className="mt-5 sm:mt-6 px-5 py-2 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Newsletter */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl px-5 sm:px-8 py-10 sm:py-12 md:py-16 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Stay Updated
            </h2>
            <p className="mt-3 sm:mt-4 max-w-xl mx-auto text-sm sm:text-base text-gray-600">
              Subscribe to our newsletter to receive the latest news and updates
              directly in your inbox.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full sm:w-80 px-4 py-3 rounded-lg border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="mt-4 text-sm font-medium text-emerald-700">
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}