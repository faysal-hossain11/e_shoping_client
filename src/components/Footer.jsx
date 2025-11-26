import React from 'react';

const Footer = () => {
    return (
        <>
            <footer className="bg-gray-900 text-gray-300">
                <div className="max-w-6xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        <div className="space-y-4">
                            <a href="#" className="inline-flex items-center gap-3">
                                <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" />
                                    <path d="M7 12c1.5-2 4-2 6 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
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
                                    <svg className="w-5 h-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 8v8a2 2 0 0 1-2 2h-1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                    <div>
                                        <div className="text-gray-300">45/30 Road 10, City Town</div>
                                    </div>
                                </li>

                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 8v6a2 2 0 0 1-2 2h-1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                    <div>
                                        <a href="tel:+880123456789" className="text-gray-300 hover:text-teal-300">+88 0123 456 789</a>
                                    </div>
                                </li>

                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 8l9 6 9-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
                                    <div>
                                        <a href="mailto:info@yourdomain.com" className="text-gray-300 hover:text-teal-300">info@yourdomain.com</a>
                                    </div>
                                </li>

                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 shrink-0 text-gray-400" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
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
                            <a href="#" className="p-2 rounded hover:bg-gray-800"><svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.238-.009-.868-.014-1.703-2.782.605-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.607.069-.607 1.004.071 1.532 1.032 1.532 1.032.892 1.529 2.341 1.088 2.91.833.091-.647.349-1.088.636-1.339-2.22-.253-4.555-1.111-4.555-4.944 0-1.091.39-1.984 1.029-2.682-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.748-1.025 2.748-1.025.546 1.378.202 2.397.1 2.65.64.698 1.028 1.591 1.028 2.682 0 3.842-2.339 4.687-4.567 4.935.359.309.679.919.679 1.852 0 1.336-.012 2.415-.012 2.744 0 .268.18.579.688.481C19.138 20.164 22 16.418 22 12z" /></svg></a>
                            <a href="#" className="p-2 rounded hover:bg-gray-800"><svg className="w-4 h-4 text-gray-400" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.47c.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.77.6-3.36-1.34-3.36-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.34-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.85c.85 0 1.71.12 2.51.34 1.9-1.29 2.74-1.02 2.74-1.02.54 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.83-2.34 4.69-4.57 4.94.35.3.67.92.67 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg></a>
                        </div>
                    </div>
                </div>

            </footer>

        </>
    );
};

export default Footer;