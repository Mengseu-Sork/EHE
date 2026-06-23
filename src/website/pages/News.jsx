import { useState } from "react";

const CATEGORIES = [
  "All",
  "Education",
  "Healthcare",
  "Economic Development",
  "Water & Sanitation",
  "Emergency Relief",
  "Agriculture",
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
  {
    id: 5,
    category: "Emergency Relief",
    title: "Rapid Response Teams Aid Flood Victims",
    date: "May 20, 2026",
    excerpt:
      "Emergency supplies and shelter reached thousands of displaced families within 48 hours.",
    image: "https://picsum.photos/seed/emergency-relief/640/420",
  },
  {
    id: 6,
    category: "Agriculture",
    title: "Drought-Resistant Crops Boost Harvests",
    date: "May 12, 2026",
    excerpt:
      "Farmer training programs introduce sustainable techniques that increase yields despite a changing climate.",
    image: "https://picsum.photos/seed/agriculture-crops/640/420",
  },
];

const SOCIAL_LINKS = [
  { name: "Facebook", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "LinkedIn", href: "#" },
];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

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
      <section className="bg-gradient-to-br from-emerald-700 to-emerald-900 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-white">News & Updates</h1>
          <p className="mt-4 max-w-2xl text-lg text-emerald-50">
            Stay informed about our latest projects, success stories, and the
            impact we're making in communities around the world.
          </p>
        </div>
      </section>

      {/* Filter pills */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap gap-3">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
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

      {/* News grid */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-56">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-emerald-600 text-white text-sm font-medium px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-500">{article.date}</p>
                  <h2 className="mt-1 text-lg font-semibold text-gray-900">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm text-gray-600">
                    {article.excerpt}
                  </p>
                  <button className="mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700">
                    Read more &rarr;
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              No updates in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl px-8 py-16 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Stay Updated</h2>
            <p className="mt-4 max-w-xl mx-auto text-gray-600">
              Subscribe to our newsletter to receive the latest news and
              updates directly in your inbox.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto"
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
                className="px-8 py-3 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors whitespace-nowrap"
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