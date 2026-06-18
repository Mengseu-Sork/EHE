import { NavLink } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/24/solid";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { useState } from "react";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const menus = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Programs", path: "/programs" },
        { name: "Projects", path: "/projects" },
        { name: "News", path: "/news" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-20 flex items-center justify-between">
                    {/* Logo */}
                    <NavLink
                        to="/"
                        className="flex items-center gap-3"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
                            <HeartIcon className="w-7 h-7 text-white" />
                        </div>

                        <div>
                            <h1 className="text-2xl font-bold text-slate-900">
                                HopeWorks
                            </h1>

                            <p className="text-xs text-slate-500">
                                Empowering Communities
                            </p>
                        </div>
                    </NavLink>

                    {/* Desktop Menu */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {menus.map((menu) => (
                            <NavLink
                                key={menu.path}
                                to={menu.path}
                                className={({ isActive }) =>
                                    `relative py-2 text-[16px] transition ${isActive
                                        ? "text-emerald-600 font-semibold"
                                        : "text-slate-700 hover:text-emerald-600"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {menu.name}

                                        <span
                                            className={`absolute left-0 bottom-0 h-[3px] bg-emerald-600 rounded-full transition-all duration-300 ${isActive
                                                    ? "w-full"
                                                    : "w-0 group-hover:w-full"
                                                }`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Right Side */}
                    <div className="hidden lg:flex items-center gap-4">
                        <NavLink
                            to="/donate"
                            className="px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition shadow-lg"
                        >
                            Donate
                        </NavLink>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() =>
                            setMobileOpen(!mobileOpen)
                        }
                        className="lg:hidden"
                    >
                        <Bars3Icon className="w-8 h-8 text-slate-800" />
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="lg:hidden border-t border-slate-100 py-4">
                        <div className="flex flex-col gap-4">
                            {menus.map((menu) => (
                                <NavLink
                                    key={menu.path}
                                    to={menu.path}
                                    className="text-slate-700 font-medium"
                                    onClick={() =>
                                        setMobileOpen(false)
                                    }
                                >
                                    {menu.name}
                                </NavLink>
                            ))}

                            <NavLink
                                to="/donate"
                                className="bg-emerald-600 text-white px-5 py-3 rounded-xl text-center font-semibold"
                            >
                                Donate
                            </NavLink>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}