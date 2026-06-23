import ngoForumLogo from "../../assets/partner/logo.jpg";
import undpLogo from "../../assets/partner/UNDP.jpg";
import unicefLogo from "../../assets/partner/UNICEF.jpg";
import ministryLogo from "../../assets/partner/Ministry.jpg";

const partners = [
    {
        name: "The NGO Forum on Cambodia",
        logo: ngoForumLogo,
    },
    {
        name: "UNDP",
        logo: undpLogo,
    },
    {
        name: "UNICEF",
        logo: unicefLogo,
    },
    {
        name: "Ministry of Health",
        logo: ministryLogo,
    },
    {
        name: "The NGO Forum on Cambodia",
        logo: ngoForumLogo,
    },
    {
        name: "UNDP",
        logo: undpLogo,
    },
    {
        name: "UNICEF",
        logo: unicefLogo,
    },
    {
        name: "Ministry of Health",
        logo: ministryLogo,
    },
];

export default function About() {

    const approach = [
        {
            title: "Community Participation",
            description:
                "We begin by listening to communities and understanding local priorities and challenges.",
        },
        {
            title: "Partnership",
            description:
                "We collaborate with local authorities, civil society, schools, and development partners.",
        },
        {
            title: "Capacity Building",
            description:
                "We strengthen local knowledge and skills to ensure long-term ownership and impact.",
        },
        {
            title: "Sustainability",
            description:
                "We focus on solutions that remain effective long after project completion.",
        },
    ];

    return (
        <div>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600&family=Inter:wght@400;500;600&display=swap');

                .ehe-serif {
                    font-family: 'Fraunces', serif;
                }

                .ehe-sans {
                    font-family: 'Inter', sans-serif;
                }

                .ehe-card {
                    transition: all .3s ease;
                }

                .ehe-card:hover {
                    transform: translateY(-4px);
                }
            `}</style>

            {/* Hero */}
            <section
                className="relative h-[70vh] flex items-center bg-cover bg-center"
                style={{ backgroundImage: `url(https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1600)` }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />

                <div className="relative max-w-7xl mx-auto px-6 w-full">
                    <div className="max-w-3xl">
                        <span className="inline-flex px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-100">
                            About EHE
                        </span>

                        <h1 className="mt-6 text-2xl md:text-5xl font-bold text-white leading-tight">
                            Environment and Health
                            <span className="block text-emerald-400">
                                Education Organization
                            </span>
                        </h1>

                        <p className="mt-8 max-w-3xl text-lg md:text-xl text-gray-200 leading-8">
                            EHE has worked alongside communities across Cambodia to protect natural resources, strengthen local leadership, improve livelihoods, and promote health and education for sustainable development.
                        </p>



                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="py-12 ehe-sans bg-gray-50">
                <div className="max-w-full mx-auto px-4 md:px-12">
                    <div className="grid lg:grid-cols-2 gap-6 md:gap-16 items-center">
                        <img
                            src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200"
                            alt="Community"
                            className="w-full h-[50vh] rounded-sm"
                        />

                        <div>
                            <span
                                className="uppercase text-sm tracking-[0.15em]"
                                style={{ color: "#8B3A2B" }}
                            >
                                Who We Are
                            </span>

                            <h2
                                className="ehe-serif mt-4 text-xl md:text-3xl text-green-700"
                            >
                                Rooted in the communities we serve
                            </h2>

                            <p className="mt-6 leading-8 text-[#3F4A44]">
                                Established in 2007, Environment and Health Education Organization (EHE)
                                is a Cambodian non-governmental organization dedicated to empowering
                                communities and promoting sustainable development.
                            </p>

                            <p className="mt-4 leading-8 text-[#3F4A44]">
                                EHE works closely with local communities, civil society networks,
                                and development partners to protect natural resources, strengthen
                                community participation, improve health and education, and support
                                equitable and sustainable livelihoods.
                            </p>
                        </div>
                    </div>
                </div>
            </section>


            {/* Approach */}
            <section className="py-20 relative overflow-hidden bg-[#e7ffed]">
                <div className="max-w-full mx-auto px-6">

                    <div className="text-center max-w-3xl mx-auto">
                        <span className="uppercase tracking-[0.2em] text-sm text-green-700 font-semibold">
                            Our Methodology
                        </span>

                        <h2 className="ehe-serif text-xl md:text-3xl mt-4 text-green-950">
                            Our Approach
                        </h2>

                        <p className="mt-6 leading-8 text-gray-600">
                            We work alongside communities, local authorities, and
                            partners to create sustainable improvements in health,
                            education, and environmental protection.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
                        {approach.map((item, index) => (
                            <div
                                key={index}
                                className="group relative bg-white rounded-3xl p-8 border border-green-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-green-700 text-white flex items-center justify-center text-xl font-bold">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <div className="w-12 h-1 mt-6 rounded-full bg-green-700" />

                                <h3 className="mt-6 text-xl font-semibold text-green-950">
                                    {item.title}
                                </h3>

                                <p className="mt-4 text-gray-600 leading-7 text-sm">
                                    {item.description}
                                </p>

                                <div className="absolute inset-0 rounded-3xl border-2 border-green-500 opacity-0 group-hover:opacity-100 transition-all duration-300" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="py-16 bg-gradient-to-b from-white to-green-50 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-50" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-100 rounded-full blur-3xl opacity-50" />

                <div className="relative max-w-full mx-auto px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <span className="inline-block px-4 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold uppercase tracking-wider">
                            Collaboration
                        </span>

                        <h2 className="ehe-serif text-xl md:text-3xl mt-6 text-green-950">
                            Partners & Supporters
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-gray-600">
                            Together with development partners, government agencies,
                            NGOs, and local communities, we create sustainable solutions
                            for health, education, and environmental protection.
                        </p>
                    </div>

                    {/* Partner Cards */}
                    <div className="relative overflow-hidden mt-8 md:mt-16">
                        <div className="flex animate-marquee gap-6 md:gap-10">
                            {[...partners, ...partners].map((partner, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 flex items-center justify-center"
                                >
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className="h-12 md:h-20 object-contain"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}