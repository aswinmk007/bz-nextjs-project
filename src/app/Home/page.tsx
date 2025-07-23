"use client";
import React, { useEffect, useState } from 'react';
import Navbar from '../navbar/page'
import Footer from '../footer/page'
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Page() {
  const router = useRouter()
  const [products, setProducts] = useState([]);


  useEffect(() => {
    fetchProducts()
  }, []);

   const fetchProducts = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();
        setProducts(data.products); 
      } catch (error) {
        console.error(error);
      }
    };

    const handleProductClick = (id: number) => {
      const isLoggedIn = document.cookie.includes('accessToken=')
      if(isLoggedIn){
        router.push(`/product/${id}`);
      }else{
        router.push('/login')
      }
  };


  return (
   <>
     {/* banner image */}
     <div>
      <img className='min-w-screen h-[500px]' src="https://pixosoft.com/images/sliders/pixosoft-slider-3.jpg" alt="" />
     </div>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-1 mt-4">
        {products.map((product) => (
          <div onClick={() => handleProductClick(product.id)} key={product.id} className="w-full mt-2 mb-3 rounded-2xl bg-white shadow flex flex-col items-center">
            <img src={product.thumbnail} alt={product.title} className="w-[210px] mb-2" />
            <p className="font-bold">PID: {product.id}</p>
            <p className="text-center">{product.title}</p>
            <p className="text-green-700 font-semibold">${product.price}</p>
          </div>
        ))}
      </div>
   </>
  );
}
