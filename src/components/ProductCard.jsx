import React from 'react';

const ProductCard = ({ product }) => {
    return (
        <div className='shadow-md shadow-gray-300 rounded-md  '>
            <div className='h-[300px]'>
                <img src={product?.images} alt={product?.title} className='h-full w-full object-cover' />
            </div>
            <div className='p-5'>
                <h2>{product?.title}</h2>

            </div>
        </div>
    );
};

export default ProductCard;