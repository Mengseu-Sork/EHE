import {
    MapPinIcon,
    PhoneIcon,
    EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Organization */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center">
                                <span className="text-xl">♥</span>
                            </div>

                            <h3 className="text-2xl font-bold">
                                HopeWorks
                            </h3>
                        </div>

                        <p className="text-slate-300 leading-7">
                            Empowering communities through education,
                            healthcare, environmental protection, and
                            sustainable development initiatives.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-5">
                            Quick Links
                        </h4>

                        <ul className="space-y-3 text-slate-300">
                            <li>
                                <a href="/">Home</a>
                            </li>
                            <li>
                                <a href="/about">About Us</a>
                            </li>
                            <li>
                                <a href="/programs">Our Work</a>
                            </li>
                            <li>
                                <a href="/news">News</a>
                            </li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-lg font-semibold mb-5">
                            Programs
                        </h4>

                        <ul className="space-y-3 text-slate-300">
                            <li>Education</li>
                            <li>Healthcare</li>
                            <li>Agriculture</li>
                            <li>Emergency Relief</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-semibold mb-5">
                            Contact Us
                        </h4>

                        <div className="space-y-4 text-slate-300">
                            <div className="flex gap-3">
                                <MapPinIcon className="w-5 h-5 mt-1 flex-shrink-0" />
                                <span>
                                    Phnom Penh, Cambodia
                                </span>
                            </div>

                            <div className="flex gap-3">
                                <PhoneIcon className="w-5 h-5 flex-shrink-0" />
                                <span>
                                    +855 12 345 678
                                </span>
                            </div>

                            <div className="flex gap-3">
                                <EnvelopeIcon className="w-5 h-5 flex-shrink-0" />
                                <span>
                                    info@hopeworks.org
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-slate-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-slate-400 text-sm">
                        © 2026 HopeWorks. All rights reserved.
                    </p>

                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a
                            href="#"
                            className="text-slate-400 hover:text-white"
                        >
                            Privacy Policy
                        </a>

                        <a
                            href="#"
                            className="text-slate-400 hover:text-white"
                        >
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}