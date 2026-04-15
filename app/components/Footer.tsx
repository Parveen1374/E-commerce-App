function Footer() {
    return (
        <footer className="bg-gray-900 pt-16 pb-8 border-t border-gray-800 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex justify-center items-center shadow-lg shadow-primary-500/20">
                                <span className="text-white font-bold text-sm">E</span>
                            </div>
                            <h2 className="text-xl font-black text-white tracking-tight">E-Commerce.</h2>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">Your premium destination for the finest products. Delivering happiness to your doorstep everyday.</p>
                        <div className="flex space-x-3">
                            <div className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 transition-colors cursor-pointer flex items-center justify-center text-white text-xs font-bold">X</div>
                            <div className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 transition-colors cursor-pointer flex items-center justify-center text-white text-xs font-bold">In</div>
                            <div className="w-9 h-9 rounded-full bg-gray-800 hover:bg-primary-600 transition-colors cursor-pointer flex items-center justify-center text-white text-xs font-bold">Gh</div>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-white font-bold mb-5 tracking-wide text-sm uppercase">Shop</h3>
                        <ul className="space-y-3 text-sm text-gray-400 font-medium">
                            <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="text-primary-600">›</span> All Products</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="text-primary-600">›</span> New Arrivals</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="text-primary-600">›</span> Discounted</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-bold mb-5 tracking-wide text-sm uppercase">Company</h3>
                        <ul className="space-y-3 text-sm text-gray-400 font-medium">
                            <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="text-primary-600">›</span> About Us</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="text-primary-600">›</span> Contact</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors flex items-center gap-2"><span className="text-primary-600">›</span> Careers</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-white font-bold mb-5 tracking-wide text-sm uppercase">Newsletter</h3>
                        <p className="text-gray-400 text-sm mb-4 font-medium leading-relaxed">Subscribe for the latest updates and exclusive early-bird offers.</p>
                        <div className="flex h-11">
                            <input type="email" placeholder="Email address" className="bg-gray-800 border-y border-l border-gray-700 text-white text-sm rounded-l-xl px-4 w-full focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-all" />
                            <button className="bg-primary-600 hover:bg-primary-500 text-white text-sm font-bold px-5 rounded-r-xl transition-colors">→</button>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm font-medium">Copyright &copy; 2026 E-Commerce. All rights reserved.</p>
                    <p className="text-gray-500 text-sm flex items-center gap-1.5 font-medium">Made with <span className="text-red-500 animate-pulse">❤️</span> by Parveen Kumar</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;