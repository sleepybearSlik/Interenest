import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';

const Comments = () => {
  return (
    <div className=' flex gap-2 justify-center items-center  py-5 bg-[#f0f0f5] filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] rounded-2xl mb-4 '>
      <div className='h-12 w-12 rounded-full'>
        <img src="/foreground.jpg" alt="" className='h-full w-full object-cover rounded-full' />
      </div>
      <div className='flex flex-col gap-2'>
        <div className='flex gap-2 mx-4 w-[100%]'>
          <p className='font-[Pinterest]'> Prashant Shrestha</p>
          <p >: This is a very nice picture on pinterest</p>
        </div>
        <div className='flex gap-2 mx-4'>
          <p>4h ago</p>
          <div> <DeleteIcon /> Delete Comment </div>
        </div>
      </div>
    </div>
  )
}

export default Comments
