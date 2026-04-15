import Link from "next/link";

function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-xl bg-white/85 border-b border-gray-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)] transition-all duration-300">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 h-20">
                <div className="flex items-center gap-3">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-primary-600 rounded-xl flex justify-center items-center shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform">
                            <span className="text-white font-bold text-xl">E</span>
                        </div>
                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                            E-Commerce<span className="text-primary-600">.</span>
                        </h1>
                    </Link>
                </div>
                <ul className="hidden md:flex items-center gap-8">
                    <li>
                        <Link href="/" className="text-sm font-bold text-gray-600 hover:text-primary-600 transition-colors">Home</Link>
                    </li>
                    <li>
                        <Link href="/products" className="text-sm font-bold text-gray-600 hover:text-primary-600 transition-colors">Products</Link>
                    </li>
                    <li>
                        <Link href="/cart" className="flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-primary-600 transition-colors">
                            Cart
                            <span className="bg-primary-100 text-primary-800 text-xs font-black px-2 py-0.5 rounded-full shadow-sm">0</span>
                        </Link>
                    </li>
                    <li>
                        <Link href="/login" className="text-sm font-bold text-gray-600 hover:text-primary-600 transition-colors">Logout</Link>
                    </li>
                </ul>
                <div className="md:hidden flex items-center">
                    <button className="text-gray-600 hover:text-primary-600 focus:outline-none">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;