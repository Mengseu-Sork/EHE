import heroImage from "../../assets/images/bg_home.jpg";

export default function Hero() {
    return (
        <section
            className="relative h-[70vh] flex items-center bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

            <div className="relative max-w-7xl mx-auto px-6 w-full">
                <div className="max-w-3xl">
                    <span className="inline-flex px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100">
                        Empowering Communities Since 2007
                    </span>

                    <h1 className="mt-6 text-2xl md:text-5xl font-bold text-white leading-tight">
                        Building Hope,
                        <span className="block text-emerald-400">
                            Changing Lives
                        </span>
                    </h1>

                    <p className="mt-6 text-xl text-gray-200">
                        Creating sustainable solutions through education,
                        healthcare, environmental protection and community
                        development.
                    </p>

                    <div className="mt-10 flex gap-4">
                        <button className="px-4 md:px-8 py-2 md:py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700">
                            Donate Now
                        </button>

                        <button className="px-4 md:px-8 py-2 md:py-4 border border-white/30 text-white rounded-xl backdrop-blur">
                            Learn More
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}