"use client";
import React, { useEffect, useState } from 'react';

export default function Page() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products');
        const data = await res.json();
        setProducts(data.products); 
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-1 mt-4">
      {products.map((p) => (
        <div key={p.id} className="w-full p-2 rounded bg-white shadow flex flex-col items-center">
          <img src={p.thumbnail} alt={p.title} className="w-[240px] mb-2" />
          <p className="font-bold">PID: {p.id}</p>
          <p className="text-center">{p.title}</p>
          <p className="text-green-700 font-semibold">${p.price}</p>
        </div>
      ))}
    </div>
  );
}
