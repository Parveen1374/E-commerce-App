import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 w-full bg-gradient-to-b from-primary-50/50 via-white to-gray-50 overflow-hidden">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 mt-4 lg:mt-10">
        
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-200 blur-[80px] opacity-40 animate-pulse mix-blend-multiply pointer-events-none"></div>
        <div className="absolute top-40 left-0 -ml-20 w-72 h-72 rounded-full bg-blue-200 blur-[80px] opacity-40 animate-pulse mix-blend-multiply pointer-events-none" style={{animationDelay: '2s'}}></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-md border border-primary-100 rounded-full px-4 py-2 w-fit shadow-sm">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary-500"></span>
              </span>
              <span className="text-sm font-semibold text-primary-800">New Summer Collection 2026</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 tracking-tight leading-[1.1]">
              Elevate Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-blue-600 pb-2">
                Everyday Style
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed font-medium">
              Discover premium quality products designed for modern life. Experience unparalleled comfort and stunning aesthetics across our entire catalog.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/products" className="inline-flex justify-center items-center px-8 py-4.5 text-lg font-bold text-white bg-primary-600 rounded-2xl hover:bg-primary-700 shadow-xl shadow-primary-600/30 transition-all transform hover:-translate-y-1">
                Shop Collection
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </Link>
              <Link href="#features" className="inline-flex justify-center items-center px-8 py-4.5 text-lg font-bold text-gray-700 bg-white border-2 border-gray-100 rounded-2xl hover:border-primary-200 hover:bg-primary-50 transition-all transform hover:-translate-y-1">
                Learn More
              </Link>
            </div>
            
            <div className="flex items-center gap-6 pt-6 border-t border-gray-200/60 mt-4">
              <div className="flex -space-x-4">
                <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm" src="https://i.pravatar.cc/100?img=1" alt="User" />
                <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm" src="https://i.pravatar.cc/100?img=2" alt="User" />
                <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm" src="https://i.pravatar.cc/100?img=3" alt="User" />
                <div className="w-12 h-12 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600 shadow-sm">+2k</div>
              </div>
              <div className="flex flex-col">
                <div className="flex text-yellow-500 text-base">★★★★★</div>
                <span className="text-sm font-bold text-gray-600 mt-0.5">From happy customers</span>
              </div>
            </div>
          </div>
          
          <div className="relative flex justify-center items-center h-full mt-10 lg:mt-0">
            {/* Stunning floating visual */}
            <div className="relative w-full max-w-lg aspect-[4/5] bg-gradient-to-tr from-primary-100 to-blue-50 rounded-[40px] shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-transform duration-700 flex items-center justify-center group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-90 transition-transform duration-1000 group-hover:scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-black/20 to-transparent"></div>
              
              {/* Floating glass card overlay */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end">
                  <div>
                    <h3 className="text-white font-bold text-2xl mb-1 drop-shadow-md">Autumn Essentials</h3>
                    <p className="text-primary-100 text-sm font-medium drop-shadow">Up to 40% Off</p>
                  </div>
                  <div className="bg-white/20 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/40 transition-colors border border-white/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full bg-white py-24 border-t border-gray-100 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-black text-gray-900 sm:text-4xl">The E-Commerce Difference</h2>
            <p className="mt-5 text-lg text-gray-600 font-medium max-w-2xl mx-auto">Everything you need, nothing you don't. We focus on providing the best shopping experience from click to delivery.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-gray-50 rounded-[2rem] p-10 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-500 border border-gray-100/0 hover:border-gray-100 transform hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-inner">
                <span className="text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Experience lightning-fast shipping directly to your doorstep. We partner with the best carriers globally.</p>
            </div>
            
            <div className="bg-gray-50 rounded-[2rem] p-10 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-500 border border-gray-100/0 hover:border-gray-100 transform hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-inner">
                <span className="text-3xl">💎</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Quality</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Every item in our collection is hand-picked and verified for exceptional quality and supreme durability.</p>
            </div>
            
            <div className="bg-gray-50 rounded-[2rem] p-10 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] transition-all duration-500 border border-gray-100/0 hover:border-gray-100 transform hover:-translate-y-2 group">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-inner">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Secure Checkout</h3>
              <p className="text-gray-600 leading-relaxed text-lg">Your data is safe with us. We use state-of-the-art encryption to ensure your transactions are 100% secure.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
