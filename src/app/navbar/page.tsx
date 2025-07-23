"use client";
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'


export default function page() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter()
  useEffect(()=>{
    setIsLoggedIn(document.cookie.includes('accessToken='))
  },[])

   const handleClick = () => {
    if (isLoggedIn) {
      // 🔓 Logout
      document.cookie = 'accessToken=; path=/; max-age=0';
      setIsLoggedIn(false);
      router.push('/');
    } else {
      // 🔐 Go to login
      router.push('/login');
    }
  };
  return (
    <div className='min-w-screen bg-white flex items-center p-6 shadow-md'>
       <div><h2 className='font-bold text-2xl'><span className='text-orange-500'>E</span>-SHOP</h2></div>
       <div className='ms-auto flex gap-6 font-bold max-md:'>
         <button onClick={handleClick} className='p-2 border border-black rounded'>
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
       </div>
    </div>
  )
}
