import Navbar from '@/Component/Navbar'
import Sidebar from '@/Component/Sidebar'
import React from 'react'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import MapsUgcIcon from '@mui/icons-material/MapsUgc';
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import Comments from '@/Component/Comments';


const page = () => {
  return (
    <div className='flex gap-8'>
      <Sidebar />

      <div className='w-[80%] flex flex-col gap-3'>
        <Navbar />
        <div className='md:flex md:flex-row flex flex-col gap-5'>
          <div className='h-4 ml-5'>
            <ArrowCircleLeftIcon className='cursor-pointer' />
          </div>
          <div className='h-[calc(100vh-100px)] md:w-[50%] w-[100%] bg-[#f5f5fc] rounded-xl flex flex-col overflow-scroll hide-scrollbar filter drop-shadow-[6px_12px_12px_rgba(0,0,0,0.4)]'>
            <div className='flex gap-8 justify-evenly items-center mt-3'>
              <FavoriteBorderIcon className='cursor-pointer' />
              <MapsUgcIcon className='cursor-pointer' />
              <p className='px-4 py-2 text-white rounded-xl bg-red-600'>Save</p>
            </div>
            <div className='h-[100%] w-[100%] rounded-2xl flex justify-center my-4'>
              <img src="/yellow.jpg" alt="" className='h-[100%] w-[80%] object-cover rounded-2xl' />
            </div>
            <div className='flex flex-col gap-5 h-[30%] mx-8'>
              <p className='font-[Pinterestmd] text-xl'>Comments </p>
              <Comments/>
              <Comments/>
              <Comments/>
              <Comments/>
              <Comments/>
              <Comments/>
              <Comments/>
              <Comments/>
            </div>
          </div>
          <div className='h-[calc(100vh-100px)] md:w-[40%] w-[100%] bg-red-600 rounded-xl overflow-scroll hide-scrollbar'>
            <div className='columns-[150px] px-4 py-4 filter drop-shadow-[6px_12px_12px_rgba(0,0,0,0.4)]'>
              <img src="/background.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/train.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/beautiful black haired anime girl _ anime wallpaper.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/foreground.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/gorl.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/lasto.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/yellow.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/coder2d.jpg" alt="" className=' rounded-lg mb-4' />
              <img src="/background.jpg" alt="" className=' rounded-lg mb-4' />

            </div>

          </div>


        </div>
      </div>

    </div>
  )
}

export default page
