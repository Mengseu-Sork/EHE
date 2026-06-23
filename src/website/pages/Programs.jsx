import {
    GlobeAltIcon,
    UsersIcon,
    HeartIcon,
    AcademicCapIcon,
    ArrowTrendingUpIcon,
    ShieldCheckIcon,
} from "@heroicons/react/24/outline";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function ProgramsPage() {
    const programs = [
        {
            icon: GlobeAltIcon,
            title: "Natural Resource Protection",
            image:
                "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600",
            description:
                "Protecting forests, biodiversity, land, and natural resources through community participation, advocacy, and sustainable management.",
        },
        {
            icon: UsersIcon,
            title: "Community Empowerment",
            image:
                "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1600",
            description:
                "Strengthening local leadership, participation, and community ownership for sustainable development.",
        },
        {
            icon: HeartIcon,
            title: "Health Promotion",
            image:
                "https://images.unsplash.com/photo-1584515933487-779824d29309?w=1600",
            description:
                "Improving health awareness, sanitation, hygiene practices, and access to community health services.",
        },
        {
            icon: AcademicCapIcon,
            title: "Education & Capacity Building",
            image:
                "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600",
            description:
                "Providing training, awareness raising, and knowledge sharing to strengthen local capacity.",
        },
        {
            icon: ArrowTrendingUpIcon,
            title: "Sustainable Livelihoods",
            image:
                "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600",
            description:
                "Supporting communities to improve incomes and resilience through sustainable livelihood opportunities.",
        },
        {
            icon: ShieldCheckIcon,
            title: "Advocacy & Networking",
            image:
                "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600",
            description:
                "Promoting community voices, strengthening networks, and supporting policy advocacy initiatives.",
        },
    ];

    const history = [
        {
            year: "2007",
            image:
                "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800",
            description:
                "EHE was officially established and registered as a Cambodian NGO.",
        },
        {
            year: "2012",
            image:
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
            description:
                "Expanded community forestry and natural resource protection initiatives.",
        },
        {
            year: "2017",
            image:
                "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800",
            description:
                "Strengthened education, health awareness, and local governance programs.",
        },
        {
            year: "2023",
            image:
                "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800",
            description:
                "Supporting communities across Cambodia through sustainable development.",
        },
    ];


    return (
        <div className="bg-white">
            <style jsx>{`
                .history-swiper .swiper-button-prev,
                .history-swiper .swiper-button-next {
                    width: 50px;
                    height: 50px;
                    background: #fb923c;
                    border-radius: 9999px;
                    color: white;
                    top: 105px; /* align with circle */
                    transform: translateY(0);
                }

                .history-swiper .swiper-button-prev {
                    left: 0px;
                }

                .history-swiper .swiper-button-next {
                    right: 0px;
                }

                .history-swiper .swiper-button-prev,
                .history-swiper .swiper-button-next {
                    top: 105px;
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
                            Our Programs
                        </span>

                        <h1 className="mt-6 text-2xl md:text-5xl font-bold text-white leading-tight">
                            Creating Sustainable Change
                        </h1>

                        <p className="mt-8 text-lg md:text-xl text-gray-200 leading-9">
                            EHE works alongside communities across Cambodia to
                            protect natural resources, strengthen local leadership,
                            improve health, promote education, and support
                            sustainable development.
                        </p>


                    </div>
                </div>
            </section>

            {/* Intro */}
            <section className="py-8 md:py-16">

                <div className="max-w-5xl mx-auto px-6 text-center">

                    <h2 className="text-xl md:text-4xl font-bold text-green-800">
                        What We Do
                    </h2>

                    <p className="mt-8 text-sm md:text-lg text-slate-600 leading-8">
                        Environment and Health Education (EHE) has worked closely with communities,
                        civil society organizations, and development partners
                        to strengthen community resilience, improve livelihoods,
                        and protect natural resources.
                    </p>

                </div>

            </section>

            {/* Programs */}
            {programs.map((program, index) => {
                const Icon = program.icon;

                return (
                    <section
                        key={index}
                        className={`py-8 md:py-16 ${index % 2 === 0
                            ? "bg-white"
                            : "bg-green-50"
                            }`}
                    >
                        <div className="max-w-full mx-auto px-6 md:px-16">

                            <div
                                className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1
                                    ? "lg:[&>*:first-child]:order-2"
                                    : ""
                                    }`}
                            >

                                <div>
                                    <img
                                        src={program.image}
                                        alt={program.title}
                                        className="
                                            w-full
                                            h-[200px]
                                            md:h-[400px]
                                            object-cover
                                            rounded-[40px]
                                            shadow-2xl
                                        "
                                    />
                                </div>

                                <div>

                                    <div className="flex items-center gap-4 mb-2">

                                        <div
                                            className="
                                                w-16 h-16
                                                rounded-2xl
                                                bg-emerald-100
                                                flex items-center justify-center
                                                flex-shrink-0
                                            "
                                        >
                                            <Icon className="w-8 h-8 text-emerald-700" />
                                        </div>

                                        <h2 className="text-lg md:text-2xl font-bold text-slate-900">
                                            {program.title}
                                        </h2>

                                    </div>

                                    <p className="mt-4 text-sm md:text-lg text-slate-600 leading-8">
                                        {program.description}
                                    </p>

                                </div>

                            </div>

                        </div>
                    </section>
                );
            })}

            <section className="py-8 md:py-16 bg-slate-50 overflow-hidden">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Heading */}
                    <div className="text-center max-w-3xl mx-auto mb-16">

                        <span className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold">
                            Our History
                        </span>

                        <h2 className="mt-6 text-3xl md:text-5xl font-bold text-green-800">
                            Our Journey
                        </h2>

                        <p className="mt-4 text-slate-600 leading-8">
                            Over the years, EHE has grown alongside communities,
                            supporting environmental protection, education,
                            health awareness, and sustainable development.
                        </p>

                    </div>

                    <div className="relative">

                        {/* Global Timeline Line */}
                        <div className="hidden xl:block absolute top-[105px] left-0 right-0 border-t-4 border-dashed border-orange-400 z-0"></div>

                        <Swiper
                            modules={[Navigation, Autoplay]}
                            navigation
                            autoplay={{
                                delay: 4000,
                                disableOnInteraction: false,
                            }}
                            loop={true}
                            speed={800}
                            spaceBetween={30}
                            breakpoints={{
                                320: {
                                    slidesPerView: 1,
                                },
                                768: {
                                    slidesPerView: 2,
                                },
                                1200: {
                                    slidesPerView: 3,
                                },
                            }}
                            className="history-swiper"
                        >
                            {history.map((item, index) => (
                                <SwiperSlide key={index}>

                                    <div className="relative text-center pb-8">

                                        {/* Circle Image */}
                                        <div
                                            className="
                                            relative
                                            mx-auto
                                            w-52 h-52
                                            rounded-full
                                            overflow-hidden
                                            border-[5px]
                                            border-orange-400
                                            bg-white
                                            shadow-xl
                                            z-10
                                        "
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.year}
                                                className="
                                                w-full
                                                h-full
                                                object-cover
                                                transition-transform
                                                duration-700
                                                hover:scale-110
                                            "
                                            />
                                        </div>

                                        {/* Description */}
                                        <p
                                            className="
                                            mt-8
                                            text-slate-600
                                            leading-8
                                            max-w-sm
                                            mx-auto
                                            min-h-[110px]
                                        "
                                        >
                                            {item.description}
                                        </p>

                                        {/* Year */}
                                        <h3
                                            className="
                                            text-xl
                                            md:text-4xl
                                            font-extrabold
                                            text-slate-800
                                        "
                                        >
                                            {item.year}
                                        </h3>

                                        {/* Dot */}
                                        <div
                                            className="
                                            mt-6
                                            w-5
                                            h-5
                                            rounded-full
                                            bg-orange-400
                                            mx-auto
                                            shadow-lg
                                        "
                                        />

                                    </div>

                                </SwiperSlide>
                            ))}
                        </Swiper>

                    </div>

                </div>

            </section>

        </div>
    );
}