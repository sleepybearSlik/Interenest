'use client'

import React, { useContext, useRef, useState } from 'react'
import { focusManager, useMutation } from '@tanstack/react-query';
import { AuthContext } from '@/Context/AuthContext'
import Upload from '../../../Component/Upload';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Image } from '@imagekit/next';

const page = () => {
  const {user} = useContext(AuthContext);
  console.log(user)
  const currentPassword=useRef();
  const newPassword=useRef();
  const confirmPassword=useRef();
  const uploadRef = useRef();


  const mutation = useMutation({
    mutationFn: async(updatedData)=>{
      const res = await axios.put(`apis/editProfile/${user?._id}`, updatedData)
      return res.data;
    },
    onSuccess:()=>{
      toast.success("Profile Updated Sucessfully");
      window.location.reload();
    },
    onError:()=>{
      toast.error("Something went wrong")
    }
  })


  const handleSubmit = async (e)=>{
    e.preventDefault();
    if(newPassword.current.value!== confirmPassword.current.value){
      alert("Password did not match")
    }
    const formData = new FormData(e.target);
    let newProfilePictureUrl = user?.profilePicture;
    const uploadedFile = await uploadRef.current.upload();
    if(uploadedFile){
      newProfilePictureUrl = uploadedFile.url;
    }
    const data = {
      username: formData.get("username"),
      email: formData.get("email"),
      currentPassword: currentPassword.current.value,
      newPassword: newPassword.current.value,
      newProfilePicture: newProfilePictureUrl
    }
    mutation.mutate(data)
  }
  return (
     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-red-600 mb-2">Edit Profile</h1>
          <p className="text-red-400 text-base">Update your account information</p>
        </div>

        {/* Form */}
        <form className="space-y-8" onSubmit={(e)=>handleSubmit(e)}>
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={user.profilePicture}
                    alt=""
                    className="w-full h-full object-cover"
                  />
              </div>
              <button
                type="button"
                className="absolute bottom-0 right-0 bg-red-600 hover:bg-red-700 text-white rounded-full p-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
            <input type="file" id="profilePicture" accept="image/*" className="hidden" />
            <Upload ref={uploadRef}>
            <label
              htmlFor="profilePicture"
              className="text-red-600 hover:text-red-700 cursor-pointer text-sm font-medium transition-colors duration-200"
            >
              Change Profile Picture
            </label>
            </Upload>
          </div>

          {/* Username */}
          <div className="space-y-2">
            <label htmlFor="username" className="block text-red-600 font-medium text-sm">
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Choose a username"
              defaultValue={user?.username}
              className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
              required
              name='username'
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-red-600 font-medium text-sm">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              defaultValue={user?.email}
              className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
              required
              name='email'
            />
          </div>
          {/* Password Change Section */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-lg font-medium text-red-600 mb-6">Change Password</h3>
            <div className="space-y-6">
              {/* Current Password */}
              <div className="space-y-2">
                <label htmlFor="currentPassword" className="block text-red-600 font-medium text-sm">
                  Current Password
                </label>
                <input
                  id="currentPassword"
                  type="password"
                  placeholder="Enter current password"
                  className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
                  ref={currentPassword}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* New Password */}
                <div className="space-y-2">
                  <label htmlFor="newPassword" className="block text-red-600 font-medium text-sm">
                    New Password
                  </label>
                  <input
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
                    ref={newPassword}
                  />
                </div>

                {/* Confirm New Password */}
                <div className="space-y-2">
                  <label htmlFor="confirmNewPassword" className="block text-red-600 font-medium text-sm">
                    Confirm New Password
                  </label>
                  <input
                    id="confirmNewPassword"
                    type="password"
                    placeholder="Confirm new password"
                    className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
                    ref={confirmPassword}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              type="submit"
              className="flex-1 h-12 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Save Changes
            </button>
            <button
              type="button"
              className="flex-1 h-12 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default page

