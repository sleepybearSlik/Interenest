"use client"
import React, { useContext, useState } from 'react'
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import FilterListIcon from '@mui/icons-material/FilterList';
import AddBoxIcon from '@mui/icons-material/AddBox';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ContrastIcon from '@mui/icons-material/Contrast';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/Context/AuthContext';




const Sidebar = () => {
  const {user}=useContext(AuthContext)
  const {dispatch} = useContext(AuthContext);
  const [position, setPosition] = useState(42.5);
  const [clicked, setClicked] = useState("");
  const [board,setBoard] = useState(190)
  const router = useRouter()
  const handleNotification =()=>{
    setPosition(7.5);
    setClicked("Notification");
  }
  const handleBoard = (e) =>{
    e.preventDefault();
    setPosition(14.5);
    setClicked("Filter");
  }

  return (

    <div className='h-[calc(100vh-0.75rem)] w-[20rem] ml-4 my-1.5 rounded-2xl bg-[#e5e5eb] flex flex-col  items-center  filter drop-shadow-[7px_4px_12px_rgba(0,0,0,0.4)] ' >
      <div className=' h-[26rem] w-max rounded-full flex flex-col gap-4 items-center justify-center'>
        {user?.profilePicture&&<img src={user.profilePicture} alt="" className=' h-24 w-24 object-cover rounded-full bg-gray-300' />}
        <p className=' text-black text-lg cursor-pointer' onClick={()=>{router.push("/Editprofile")}}> Edit Profile</p>
      </div>
      <div className='h-full bg-[#e5e5eb] pb-15  w-full flex items-center justify-end rounded-b-2xl '>
        
      <div className='font-[Pinterestmd] text-base flex flex-col gap-8 items-center justify-center h-full w-full pb-15 mt-15'>
        <div className='flex items-center justify-center gap-2  '>
        <HomeFilledIcon  className={`${clicked === "Home" ? "text-blue-800" : "text-black"}  cursor-pointer z-10 transition-all duration-500`}/>
        <span
          className={`${clicked === "Home" ? "text-blue-800" : "text-black"}  cursor-pointer z-10 transition-all duration-500`}
          onClick={() => {
            setPosition(18);
            setClicked("Home");
          }}
        >
          Home
        </span>
        </div>
        <div className='flex items-center justify-center gap-2 '>
       

        <FilterListIcon className={`${clicked === "Filter"? "text-red-600" : "text-black"}  cursor-pointer z-10 transition-all duration-500`}/>

        <span
          className={`${clicked === "Filter" ? "text-red-600" : "text-black"} cursor-pointer z-10  transition-all duration-500`}
          onClick={(e) => handleBoard(e)}
        >
          Create Board
        </span>
        </div>
        <div className='flex items-center justify-center gap-2 '>
        <AddBoxIcon className={`${clicked === "Add Pin"? "text-blue-800" : "text-black"} cursor-pointer z-10 transition-all duration-500`}/>
        <span
          className={`${clicked === "Add Pin" ? "text-blue-800" : "text-black"} cursor-pointer z-10 transition-all duration-500`}
          onClick={() => {
            setPosition(11);
            setClicked("Add Pin");
          }}
        >
          Add Pin
        </span>
        </div>
        <div  className='flex items-center justify-center gap-2 '>
        <NotificationsIcon className={`${clicked === "Notification"? "text-red-600" : "text-black"} cursor-pointer z-10 transition-all duration-500`}/>
        <span
          className={`${clicked === "Notification" ? "text-red-600" : "text-black"} cursor-pointer z-10 transition-all duration-500`}
          onClick={() =>  handleNotification()}
        >
          Notification
        </span>
        </div>
        <div className='flex items-center justify-center gap-2 '>
        <ContrastIcon className={`${clicked === "Switch Theme"? "text-green-700" : "text-black"} cursor-pointer z-10 transition-all duration-500`}/>
        <span
          className={`${clicked === "Switch Theme" ? "text-green-700" : "text-black"} cursor-pointer z-10 transition-all duration-500`}
          onClick={() => {
            setPosition(4);
            setClicked("Switch Theme");
          }}
        >
          Switch Theme
        </span>
        </div>
       
       
        {/* <div style={{ bottom: `${position}rem`, left: "30rem" }} className=' bg-white h-10 w-full [clip-path:polygon(0.87%_34.5%,7.75%_28.75%,93%_28.75%,99.87%_25.02%,99.87%_75.25%,93%_71.5%,7.75%_71.5%,0.87%_65.98%)] '>
        </div> */}
       
       
      </div>

      </div>
      <div className='px-1 py-2 bg-red-600 rounded-2xl cursor-pointer'onClick={() => {
    dispatch({type: 'LOGOUT'});
    router.push('/Login');
  }}>
        logout
      </div>

      
     
    </div>
    




   
   
    
  )
}

export default Sidebar
