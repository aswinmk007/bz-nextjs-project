import React from 'react'

export default function page() {
  return (
    <div className='min-w-screen flex justify-around items-center p-6 shadow-2xl'>
        <div>
            <h2 className='font-bold text-2xl'><span className='text-orange-500'>E</span>-SHOP</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing <br /> elit. Sequi atque, aliquam hic natus quis laborum <br /> dolores cupiditate eum ex, aperiam nemo, ratione <br /> nihil pariatur amet officiis debitis in non autem.</p>
        </div>

        <div>
            <h3 className='font-bold'>Services</h3>
            <p>Cart</p>
            <p>store</p>
            <p>FAQ</p>
        </div>

         <div>
            <h3 className='font-bold'>Contact</h3>
            <p>Kochi</p>
            <p>674532</p>
            <p>eshop@gmail.com</p>
        </div>
    </div>
  )
}
