import Link from 'next/link';

function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-blue-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-primary-200 rounded-full blur-[100px] opacity-50"></div>
            <div className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-blue-200 rounded-full blur-[100px] opacity-50"></div>

            <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-xl p-10 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white z-10">
                <div>
                    <div className="mx-auto w-12 h-12 bg-primary-600 rounded-2xl flex justify-center items-center shadow-lg shadow-primary-500/30">
                        <span className="text-white font-bold text-2xl">E</span>
                    </div>
                    <h2 className="mt-6 text-center text-3xl font-black text-gray-900 tracking-tight">
                        Create Account
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600 font-medium">
                        Join us and shop your favorite products
                    </p>
                </div>
                
                <form className="mt-8 space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="sr-only" htmlFor="name">Full Name</label>
                            <input 
                                id="name"
                                type="text" 
                                placeholder="Full Name" 
                                className="appearance-none relative block w-full px-4 py-4 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm bg-gray-50/50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="sr-only" htmlFor="email">Email Address</label>
                            <input 
                                id="email"
                                type="email" 
                                placeholder="Email Address" 
                                className="appearance-none relative block w-full px-4 py-4 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm bg-gray-50/50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="sr-only" htmlFor="password">Password</label>
                            <input 
                                id="password"
                                type="password" 
                                placeholder="Password" 
                                className="appearance-none relative block w-full px-4 py-4 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm bg-gray-50/50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="sr-only" htmlFor="confirm-password">Confirm Password</label>
                            <input 
                                id="confirm-password"
                                type="password" 
                                placeholder="Confirm Password" 
                                className="appearance-none relative block w-full px-4 py-4 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 focus:z-10 sm:text-sm bg-gray-50/50 transition-all"
                            />
                        </div>
                    </div>

                    <div className="flex items-center">
                        <input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer" />
                        <label htmlFor="terms" className="ml-2 block text-sm text-gray-700 font-medium cursor-pointer">
                            I agree to the <a href="#" className="font-bold text-primary-600 hover:text-primary-500 transition-colors">Terms & Conditions</a>
                        </label>
                    </div>

                    <div>
                        <button 
                            type="submit" 
                            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 shadow-lg shadow-primary-600/30 transition-all hover:shadow-xl hover:-translate-y-0.5"
                        >
                            Create Account
                        </button>
                    </div>
                </form>
                
                <p className="mt-8 text-center text-sm text-gray-600 font-medium">
                    Already have an account?{' '}
                    <Link href="/login" className="font-bold text-primary-600 hover:text-primary-500 transition-colors">
                        Sign in
                    </Link>
                </p>
                <div className="text-center mt-4">
                    <Link href="/" className="text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors">
                        ← Back to home
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;