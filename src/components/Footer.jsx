import React from 'react';

const Footer = () => {
    return (
        <>
            <footer className="bg-gray-900 text-gray-300">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div className="space-y-4">
                            <a href="#" className="inline-flex items-center gap-3">
                                <path d="M7 12c1.5-2 4-2 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                <span className="text-white font-semibold text-lg">YourCompany</span>
                            </a>

                            <p className="text-sm text-gray-400 leading-relaxed">
                                We are a young company always looking for new and creative ideas to help you sell your products in your everyday life.
                            </p>

                            <a href="#" className="text-sm text-teal-300 hover:text-teal-200">Our Team →</a>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-white font-semibold">Contact</h3>

                            <ul className="space-y-3 text-sm">
                                <li className="flex items-start gap-3">
                                    <div>
                                        <div className="text-gray-300">45/30 Road 10, City Town</div>
                                    </div>
                                </li>

                                <li className="flex items-start gap-3">
                                    <div>
                                        <a href="tel:+880123456789" className="text-gray-300 hover:text-teal-300">+88 0123 456 789</a>
                                    </div>
                                </li>

                                <li className="flex items-start gap-3">
                                    <div>
                                        <a href="mailto:info@yourdomain.com" className="text-gray-300 hover:text-teal-300">info@yourdomain.com</a>
                                    </div>
                                </li>

                                <li className="flex items-start gap-3">
                                    <div className="text-sm text-gray-400">Skype: you_online</div>
                                </li>
                            </ul>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h4 className="text-white font-semibold">Links</h4>
                                <ul className="mt-3 space-y-2 text-sm text-gray-400">
                                    <li><a href="#" className="hover:text-teal-300">Home</a></li>
                                    <li><a href="#" className="hover:text-teal-300">Features</a></li>
                                    <li><a href="#" className="hover:text-teal-300">How it works</a></li>
                                    <li><a href="#" className="hover:text-teal-300">Our clients</a></li>
                                </ul>
                            </div>

                            <div>
                                <h4 className="text-white font-semibold">Company</h4>
                                <ul className="mt-3 space-y-2 text-sm text-gray-400">
                                    <li><a href="#" className="hover:text-teal-300">Plans & pricing</a></li>
                                    <li><a href="#" className="hover:text-teal-300">Affiliates</a></li>
                                    <li><a href="#" className="hover:text-teal-300">Terms</a></li>
                                    <li><a href="#" className="hover:text-teal-300">Privacy</a></li>
                                </ul>
                            </div>
                        </div>

                    </div>

                    <div className="mt-8 border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-gray-500">© <span id="fYear"></span> YourCompany. All rights reserved.</p>

                        <div className="flex items-center gap-3">
                            <a href="#" className="p-2 rounded hover:bg-gray-800"></a>
                            <a href="#" className="p-2 rounded hover:bg-gray-800"></a>
                        </div>
                    </div>
                </div>

            </footer>

        </>
    );
};

export default Footer;