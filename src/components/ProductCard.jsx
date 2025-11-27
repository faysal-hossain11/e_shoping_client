import Link from 'next/link';
import React from 'react';

const ProductCard = ({ product }) => {
     
    return (
        <div className='shadow-md shadow-gray-300 rounded-md  '>
            <div className='h-[300px]'>
                <img src={product?.images} alt={product?.title} className='h-full w-full object-cover rounded-md' />
            </div>
            <div className='p-5'>
                <h2 className='text-2xl mb-4'>{product?.title}</h2>
                <p className='text-sm mb-3'>{product?.description.length > 70 ? product?.description.slice(0, 70) +"..." : product?.description}</p>
                <p className='mb-3 '>${product?.price}</p>
                <Link href={`/shop/${product?.id}`} className='w-full block text-center rounded-md py-2 text-white bg-sky-300 text-[18px] hover:bg-sky-500 transition-all duration-300'>Details</Link>
            </div>
        </div>
    );
};

export default ProductCard;