import Navbar from '@/Component/Navbar'
import Sidebar from '@/Component/Sidebar'
import React from 'react'

const page = () => {
  return (
    <div className='flex gap-8'>
      <Sidebar />
      <div className='w-[80%] flex flex-col gap-3'>
        <Navbar />
        <div className='flex flex-col items-start mx-10'>
          <p className='font-[Pinterest] text-2xl text-red-600'>
            Notification
          </p>
          <div className='w-[84%] h-[39rem] overflow-y-scroll custom-scroll bg-[#f5f5fc]  filter drop-shadow-[6px_12px_12px_rgba(0,0,0,0.4)] rounded-2xl my-8 flex py-10 flex-col gap-8 items-center'>

            <div className='w-[80%] h-[210px] bg-white  filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>
            <div className='w-[80%] h-[210px] bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>
            <div className='w-[80%] h-[210px] bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>
            <div className='w-[80%] h-[210px] bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>
            <div className='w-[80%] h-[210px] bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>
            <div className='w-[80%] h-[210px] bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>
            <div className='w-[80%] h-[210px] bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl flex-shrink-0'>

            </div>


          </div>


        </div>

      </div>


    </div>
  )
}

export default page
