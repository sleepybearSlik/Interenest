
import React, { useContext } from 'react'

const Saveddatagroup = ({post}) => {
  console.log(post)
 

  return (
    <div className='flex  gap-4 custom-scroll sm:h-52 sm:w-96 h-36 w-64 flex-shrink-0 '>
      <div className='flex gap-0.5 w-[100%] '>
        <div className='w-[75%] rounded-tl-xl rounded-bl-xl'>
         <img src="/yellow.jpg" alt="" className='h-full w-full object-cover rounded-tl-xl rounded-bl-xl' />
        </div>
        <div className='flex flex-col gap-0.5 w-[25%] rounded-tr-xl rounded-br-xl'>
          <img src="/gorl.jpg" alt="" className='h-[50%] w-full object-cover rounded-tr-xl ' />
          <img src="/train.jpg" alt="" className='h-[49%] w-full object-cover rounded-br-xl ' /> 

        </div>
      </div>

    </div>
  )
}

export default Saveddatagroup
