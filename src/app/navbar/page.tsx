import React from 'react'

export default function page() {
  return (
    <div className='min-w-screen bg-white flex items-center p-6 shadow-md'>
       <div><h2 className='font-bold text-2xl'><span className='text-orange-500'>E</span>-SHOP</h2></div>
       <div className='ms-auto flex gap-6 font-bold max-md:'>
        <h5>Products</h5>
        <h5>Store</h5>
        <h5>Cart</h5>
        <h5>FAQ</h5>
       </div>
    </div>
  )
}
