import { useFetch } from "@/app/lib/products";

import styles from "./products.module.css";
import Link from "next/link";

async function ProductsPage() {
    const data = await useFetch("https://dummyjson.com/products");
    const products = data?.products || [];
    
    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1>Our Collection</h1>
                <p>Discover the latest trending products from our catalog</p>
            </header>
            
            <div className={styles.grid}>
                {products.map((product: any) => {
                    // Calculate original price based on current price & discount
                    const originalPrice = product.discountPercentage 
                        ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
                        : null;

                    return (
                        <article key={product.id} className={styles.card}>
                            {product.discountPercentage > 0 && (
                                <span className={styles.discountBadge}>
                                    -{Math.round(product.discountPercentage)}%
                                </span>
                            )}
                            {product.category && (
                                <span className={styles.categoryBadge}>
                                    {product.category.replace('-', ' ')}
                                </span>
                            )}
                            
                            <div className={styles.imageWrapper}>
                                <img 
                                    src={product.thumbnail} 
                                    alt={product.title} 
                                    className={styles.image} 
                                />
                            </div>
                            
                            <div className={styles.content}>
                                <h2 className={styles.title} title={product.title}>
                                    {product.title}
                                </h2>
                                
                                <div className={styles.footer}>
                                    <div className={styles.priceWrapper}>
                                        {originalPrice && (
                                            <span className={styles.originalPrice}>${originalPrice}</span>
                                        )}
                                        <span className={styles.price}>${product.price}</span>
                                    </div>
                                    {product.rating && (
                                        <div className={styles.rating}>
                                            <span className={styles.ratingIcon}>★</span> 
                                            {Number(product.rating).toFixed(1)}
                                        </div>
                                    )}
                                    
                                </div>
                                <div className={styles.buttonWrapper}>
                                        <button className={styles.addToCart}>
                                            Add to Cart
                                        </button>
                                        <Link href={`/products/${product.id}`} className={styles.viewProduct}>
                                            View Product
                                        </Link>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>
        </main>
    );
}

export default ProductsPage;