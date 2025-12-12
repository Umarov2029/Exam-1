import React from "react";
import logo from "./../../assets/Logo.svg";

const Footer = () => {
    return (
        <section className="bg-white py-16 px-6 md:px-20">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-12 mb-12">
                <div className="flex-1">
                    <h2 className="text-3xl font-semibold text-[#211F54] mb-4">
                        Quality cleaning for your home
                    </h2>
                    <p className="text-gray-600 mb-6">
                        Lorem ipsum dolor sit amet cteturdo adipiscing elit, sed do eiusmod.
                    </p>
                    <div className="flex gap-2">
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                        <div className="w-5 h-5 bg-gray-300 rounded"></div>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold text-[#211F54] mb-4">Contact us</h3>
                    <p className="text-gray-600">
                        1827 Nickel Road, Los Angeles, CA, 90017, United States
                    </p>
                    <p className="text-gray-600 mt-2">(414) 567 - 2109</p>
                    <p className="text-gray-600">contact@cleaning.com</p>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-4 text-[#211F54]">Hours</h3>
                    <p className="text-gray-600">Monday to Friday: 6:00 AM - 9:00 PM</p>
                    <p className="text-gray-600 mt-2">Saturday &amp; Sunday: 8:00 AM - 8:00 PM</p>
                </div>
                <div className="mt-6">
                    <h4 className="text-lg font-semibold mb-2 text-[#211F54]">Get a free estimate</h4>
                    <p className="text-blue-700 font-bold text-lg">(414) 567 - 2109</p>
                    <p className="mt-2">
                        Lorem ipsum dolor sit amet ectetur adipiscing elit, sed do eiusmod.
                    </p>
                    <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                        Request a free quote
                    </button>
                </div>
            </div>

            <footer className="flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm border-t pt-6">
                <span className="mb-4 md:mb-0">
                    <img src={logo} alt="Cleaning X Logo" className="h-6" />
                </span>
                <span className="text-center md:text-right">
                    Copyright © Cleaning X | Designed by <span className="text-[#0075FF] underline">BRIX Templates</span> – Powered by <span className="text-[#0075FF] underline">Webflow</span> – <span className="text-[#0075FF] underline">Licenses</span>
                </span>
            </footer>
        </section>
    );
};

export default Footer;