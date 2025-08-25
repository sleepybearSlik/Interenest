'use client'
import { AuthContext } from '@/Context/AuthContext'
import Link from 'next/link'
import React, { useContext } from 'react'

const Navbar = () => {
  const {user} = useContext(AuthContext)
  // console.log(user?._id)
  

  return (
    <div className='flex gap-10 w-[calc(100%)] justify-around items-center h-14 my-1.5 px-4 pr-10'>
      <input type="text" placeholder='Search your ideas here...' className='bg-[#FFFFFF] h-10 w-[80%] px-3 rounded-xl outline-none drop-shadow-[7px_4px_8px_rgba(0,0,0,0.4)]'/>
      <div className=' w-[8%]'>
        <Link href={`/Profile/${user?._id}`}>
        <img src={user?.profilePicture} alt="" className='rounded-full h-12 w-12 bg-gray-100'/>
        </Link>
      </div>
    </div>
  )
}

export default Navbar
