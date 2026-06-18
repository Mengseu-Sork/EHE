export default function CTA() {
    const posts = [
        {
            id: 1,
            category: "Water & Sanitation",
            date: "February 28, 2024",
            title: "Clean Water Project Brings Relief to 10,000 People",
            description:
                "The completion of 20 new wells and water purification systems has provided clean and safe drinking water to thousands of families.",
            image:
                "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
        },
        {
            id: 2,
            category: "Emergency Relief",
            date: "February 20, 2024",
            title: "Emergency Response: Supporting Earthquake Victims",
            description:
                "Rapid response teams have deployed emergency shelter, food, and medical care to communities affected by recent disasters.",
            image:
                "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800",
        },
        {
            id: 3,
            category: "Agriculture",
            date: "February 15, 2024",
            title: "Sustainable Agriculture Training Transforms Communities",
            description:
                "Farmers are learning climate-resilient techniques that improve productivity while protecting natural resources.",
            image:
                "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800",
        },
        {
            id: 4,
            category: "Education",
            date: "January 30, 2024",
            title: "New Schools Open Doors for Rural Children",
            description:
                "Hundreds of students now have access to quality education through newly constructed learning facilities.",
            image:
                "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
        },
        {
            id: 5,
            category: "Healthcare",
            date: "January 25, 2024",
            title: "Mobile Clinics Deliver Essential Healthcare Services",
            description:
                "Healthcare teams reached remote villages with vaccinations, maternal care, and health education programs.",
            image:
                "https://images.unsplash.com/photo-1584515933487-779824d29309?w=800",
        },
        {
            id: 6,
            category: "Environment",
            date: "January 10, 2024",
            title: "Community Tree Planting Initiative Restores Ecosystems",
            description:
                "Volunteers planted over 50,000 trees to restore degraded landscapes and promote biodiversity.",
            image:
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
        },
    ];

    return (
        <section className="py-24 bg-gray-50">
            <div className="max-w-full mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                        Featured Stories
                    </span>

                    <h2 className="mt-6 text-2xl md:text-4xl font-bold text-gray-900">
                        Our Latest Impact
                    </h2>

                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover how our programs are transforming lives
                        and creating sustainable change.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition"
                        >
                            <div className="relative">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="w-full h-64 object-cover"
                                />

                                <span className="absolute top-5 left-5 bg-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                    {post.category}
                                </span>
                            </div>

                            <div className="p-7">
                                <p className="text-gray-500 text-sm mb-4">
                                    📅 {post.date}
                                </p>

                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    {post.title}
                                </h3>

                                <p className="text-gray-600 leading-8">
                                    {post.description}
                                </p>

                                <button className="mt-6 text-emerald-600 font-semibold hover:text-emerald-700">
                                    Read More →
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}