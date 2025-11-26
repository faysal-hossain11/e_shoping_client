import ProductCard from '../../components/ProductCard';
import React from 'react';

const Shop = async () => {

    const data = await fetch('http://localhost:5000/products')
    const products = await data.json();
    console.log("home page", products);

    return (
        <div className="max-w-[1440px] mx-auto grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-20 mb-16">
            {
                products && products?.map((product) => {
                    return (
                        <div key={product?.id}>
                            <ProductCard product={product} />
                        </div>
                    )
                })
            }
        </div>
    );
};

export default Shop;