import { useFetch } from "@/app/lib/products";
import Link from 'next/link';
import AddToCartButton from "@/app/components/AddToCartButton";

async function ProductsDetail({params}: {params: Promise<{id: string}>}) {
    const {id} = await params;
    const data = await useFetch(`https://dummyjson.com/products/${id}`);
    
    if (!data) {
        return <div className="text-center py-20 text-xl font-medium text-gray-500">Product not found.</div>;
    }

    const product = data;

    const originalPrice = product.price && product.discountPercentage 
        ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
        : null;

    return (
        <div className="container mx-auto px-4 py-8 lg:py-12 max-w-7xl flex-1 flex flex-col">
            {/* Breadcrumbs */}
            <nav className="text-sm font-medium text-gray-500 mb-8 flex items-center space-x-2">
                <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
                <span>/</span>
                <Link href="/products" className="hover:text-primary-600 transition-colors">Products</Link>
                <span>/</span>
                <span className="text-primary-600 capitalize">{product.category}</span>
            </nav>

            {/* Product Header / Main Info */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16">
                
                {/* Images Section */}
                <div className="flex flex-col gap-4">
                    <div className="bg-white rounded-2xl p-8 flex items-center justify-center border border-gray-100 shadow-sm overflow-hidden group">
                        <img 
                            src={product.images?.[0] || product.thumbnail} 
                            alt={product.title} 
                            className="w-full max-w-md h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03] aspect-square" 
                        />
                    </div>
                    {product.images && product.images.length > 1 && (
                        <div className="grid grid-cols-4 gap-4">
                            {product.images.slice(1, 5).map((img: string, idx: number) => (
                                <div key={idx} className="bg-white rounded-xl p-2 border border-gray-100 flex items-center justify-center cursor-pointer hover:border-primary-400 transition-colors aspect-square">
                                    <img src={img} alt={`view ${idx}`} className="w-full h-full object-contain" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Info Section */}
                <div className="flex flex-col">
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                            {product.brand ? (
                                <span className="bg-primary-50 text-primary-700 border border-primary-100 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                                    {product.brand}
                                </span>
                            ) : <div></div>}
                            <span className={`text-sm font-bold flex items-center gap-1.5 ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                <span className="relative flex h-2.5 w-2.5">
                                  {product.stock > 0 && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
                                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                </span>
                                {product.availabilityStatus} ({product.stock} left)
                            </span>
                        </div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3 leading-tight tracking-tight">{product.title}</h1>
                        <div className="flex items-center gap-3 text-sm">
                            <span className="flex items-center text-yellow-400 text-lg">
                                {'★'.repeat(Math.round(product.rating || 0))}{'☆'.repeat(5 - Math.round(product.rating || 0))}
                            </span>
                            <span className="font-semibold text-gray-700">{Number(product.rating).toFixed(1)} Rating</span>
                            <span className="text-gray-300">|</span>
                            <span className="text-gray-500 font-medium">SKU: {product.sku}</span>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-6">
                        <div className="flex items-end gap-3 mb-1">
                            <span className="text-4xl font-black text-gray-900">${product.price?.toFixed(2)}</span>
                            {originalPrice && (
                                <>
                                    <span className="text-xl text-gray-400 line-through mb-1 font-medium">${originalPrice}</span>
                                    <span className="text-sm font-bold text-red-600 bg-red-100 px-2.5 py-1 rounded-lg ml-2 mb-1.5">
                                        Save {product.discountPercentage}%
                                    </span>
                                </>
                            )}
                        </div>
                        <p className="text-gray-500 text-sm mt-2 flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
                            {product.shippingInformation || 'Standard shipping'}
                        </p>
                    </div>

                    <p className="text-gray-600 text-base leading-relaxed mb-8 flex-grow">{product.description}</p>

                    {/* Tags */}
                    {product.tags && product.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-8">
                            {product.tags.map((tag: string) => (
                                <span key={tag} className="bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg text-sm capitalize font-medium hover:border-gray-300 transition-colors cursor-default">
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Action */}
                    <div className="pt-6 border-t border-gray-100">
                        <AddToCartButton product={product} />
                    </div>
                </div>
            </div>

            {/* Additional Information Grid */}
            <div className="border-t border-gray-100 pt-12 pb-16">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-8">Technical Specifications</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="text-primary-500 mb-3 bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Warranty</h3>
                        <p className="text-gray-600 font-medium">{product.warrantyInformation || 'N/A'}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="text-primary-500 mb-3 bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Return Policy</h3>
                        <p className="text-gray-600 font-medium">{product.returnPolicy || 'N/A'}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="text-primary-500 mb-3 bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Dimensions & Weight</h3>
                        <p className="text-gray-600 font-medium">
                            {product.dimensions ? `${product.dimensions.width} x ${product.dimensions.height} x ${product.dimensions.depth} cm` : 'N/A'}<br/>
                            {product.weight ? `${product.weight} g` : ''}
                        </p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="text-primary-500 mb-3 bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M18.3333 4.54545h-3.41164C14.5057 1.95669 13.3857 1 12.0001 1c-1.3857 0-2.50567.95668-2.92163 2.54545H5.66675c-1.28565 0-2.33333 1.01819-2.33333 2.27273V20.2727C3.33342 21.5273 4.3811 22.5455 5.66675 22.5455h12.6665c1.2857 0 2.3334-1.0182 2.3334-2.2728V6.81818c0-1.25454-1.0477-2.27273-2.3333-2.27273zM12.0001 2.81818c.6428 0 1.1666.50909 1.1666 1.13637s-.5238 1.13636-1.1666 1.13636c-.6429 0-1.1667-.50909-1.1667-1.13636s.5238-1.13637 1.1667-1.13637zm7.5002 17.4545c0 .3136-.262.5682-.5834.5682H5.08341c-.32135 0-.58333-.2546-.58333-.5682V6.25c0-.31364.26198-.56818.58333-.56818h3.04169c.40455.95922 1.3644 1.62888 2.4583 1.62888 1.0939 0 2.0537-.66966 2.4583-1.62888h3.2917c.3214 0 .5834.25454.5834.56818v14.0227z"></path></svg>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-2">Order Info</h3>
                        <p className="text-gray-600 font-medium">
                            MOQ: {product.minimumOrderQuantity || 1} units<br/>
                            {product.meta?.qrCode && (
                                <a href={product.meta.qrCode} target="_blank" rel="noreferrer" className="text-primary-600 hover:text-primary-800 hover:underline">Scan QR</a>
                            )}
                        </p>
                    </div>
                </div>
            </div>

            {/* Reviews Section */}
            {product.reviews && product.reviews.length > 0 && (
                <div className="border-t border-gray-100 pt-12 pb-8">
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                        Customer Reviews 
                        <span className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full font-bold">{product.reviews.length}</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {product.reviews.map((review: any, idx: number) => (
                            <div key={idx} className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">
                                <div className="flex justify-between items-start mb-5">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                                            {review.reviewerName?.charAt(0) || 'U'}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900">{review.reviewerName}</h4>
                                            <p className="text-xs text-gray-500 font-medium">{new Date(review.date).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="flex text-yellow-400 text-sm">
                                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                    </div>
                                </div>
                                <p className="text-gray-700 italic flex-grow">"{review.comment}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductsDetail;