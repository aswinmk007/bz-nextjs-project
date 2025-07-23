'use client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';


export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) return <div className="p-4 text-center">Loading...</div>;
  if (!product) return <div className="p-4 text-center text-red-500">Product not found</div>;

  return (
   <>
     <div className='min-w-screen h-screen flex justify-center items-center flex-col'>
        <div className="grid grid-cols-2 p-6 shadow-2xl w-[780px] rounded-2xl">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={500}
            height={300}
            className="rounded-lg ml-8"
          />
          <div className='mt-28'>
            <h1 className="text-2xl font-bold">{product.title}</h1>
            <p className="text-gray-700 mt-2">{product.description}</p>
            <p className="text-green-600 font-bold text-xl mt-4">${product.price}</p>
          </div>
        </div>
     </div>
   </>
  );
}
