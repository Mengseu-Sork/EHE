import {
    UsersIcon,
    GlobeAltIcon,
    HeartIcon,
    ArrowTrendingUpIcon,
} from "@heroicons/react/24/outline";

export default function Statistics() {
    const stats = [
        {
            icon: UsersIcon,
            value: "50,000+",
            title: "Lives Impacted",
        },
        {
            icon: GlobeAltIcon,
            value: "25",
            title: "Countries Served",
        },
        {
            icon: HeartIcon,
            value: "200+",
            title: "Active Projects",
        },
        {
            icon: ArrowTrendingUpIcon,
            value: "95%",
            title: "Success Rate",
        },
    ];

    return (
        <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-200/30 rounded-full blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
                {/* Heading */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-5">
                        Our Global Impact
                    </span>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Transforming Lives Through
                        <span className="block text-emerald-600 mt-2">
                            Sustainable Development
                        </span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        Together with communities, partners, and supporters,
                        we continue creating meaningful and lasting change.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={index}
                                className="group relative bg-white/80 backdrop-blur-lg border border-white shadow-lg rounded-3xl p-8 text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                            >
                                {/* Glow Effect */}
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/0 via-emerald-500/5 to-green-500/0 opacity-0 group-hover:opacity-100 transition duration-500" />

                                {/* Icon */}
                                <div className="relative flex items-center justify-center w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg group-hover:scale-110 transition duration-500">
                                    <Icon className="w-10 h-10 text-white" />
                                </div>

                                {/* Number */}
                                <h3 className="text-2xl lg:text-4xl font-extrabold text-gray-900 mb-2">
                                    {item.value}
                                </h3>

                                {/* Title */}
                                <p className="text-gray-600 font-medium text-lg">
                                    {item.title}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}