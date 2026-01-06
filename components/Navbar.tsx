"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full bg-white shadow-sm z-50">
            <nav className="flex items-center justify-between px-4 py-2">

                {/* Logo */}
                <div className="flex items-center gap-2">
                        <Image src="/logo.png" alt="logo" height={40} width={40}/>
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-8 text-red-500 font-medium">
                    <li><Link href="/#home" className="hover:text-red-600">Home</Link></li>
                    <li><Link href="/#about" className="hover:text-red-600">About</Link></li>
                    <li><Link href="/#appointment" className="hover:text-red-600">Book Appointment</Link></li>
                    <li><Link href="/#contact" className="hover:text-red-600">Contact</Link></li>
                </ul>

                {/* Desktop Buttons */}
                <div className="hidden md:flex items-center gap-3">
                    <Link
                        href="tel:+91XXXXXXXXXX"
                        className="text-center px-6 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                    >
                        Call Now
                    </Link>

                    <Link
                        href="https://wa.me/91XXXXXXXXXX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-center px-6 py-3 rounded-xl border border-red-500 text-red-500 font-semibold hover:bg-red-50 transition"
                    >
                        WhatsApp
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden text-red-500 focus:outline-none"
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                    >
                        {open ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile Menu */}
            {open && (
                <div className="md:hidden bg-white border-t shadow-sm">
                    <ul className="flex flex-col items-center gap-4 py-6 text-red-500 font-medium">
                        <li><Link onClick={() => setOpen(false)} href="/#home">Home</Link></li>
                        <li><Link onClick={() => setOpen(false)} href="/#about">About</Link></li>
                        <li><Link onClick={() => setOpen(false)} href="/#appointment">Book Appointment</Link></li>
                        <li><Link onClick={() => setOpen(false)} href="/#contact">Contact</Link></li>
                    </ul>

                    <div className="flex flex-col gap-3 px-6 pb-6">
                        <Link
                            href="tel:+91XXXXXXXXXX"
                            className="text-center px-6 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
                        >
                            Call Now
                        </Link>

                        <Link
                            href="https://wa.me/91XXXXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-center px-6 py-3 rounded-xl border border-red-500 text-red-500 font-semibold hover:bg-red-50 transition"
                        >
                            WhatsApp
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
