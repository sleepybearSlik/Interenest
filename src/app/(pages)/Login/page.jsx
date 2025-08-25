"use client"
import { AuthContext } from '@/Context/AuthContext';
import { useMutation } from '@tanstack/react-query';
import {LoginFailure, LoginStart, LoginSuccess} from '../../../Context/AuthAction'
import axios from 'axios';
import { useRouter } from 'next/navigation';
import React, { useContext, useRef } from 'react'
const page = () => {
  const username = useRef();
  const password = useRef();
  const router = useRouter();
  const {dispatch}= useContext(AuthContext)
  const mutation = useMutation({
    mutationFn: async (userData)=>{
      const res = await axios.post('apis/loginUser', userData);
      return res.data;
    },
    onMutate:()=>{
      dispatch(LoginStart());
    },
    onSuccess:(response)=>{
      dispatch(LoginSuccess(response?.data));
      router.push('/');
    },
    onError: (error)=>{
      dispatch(LoginFailure(error.response?.data?.message));
    },
  })
  const handleSubmit = async (e) => {
    e.preventDefault();
    mutation.mutate({
      username: username.current.value,
      password: password.current.value
    })

  }
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 ">
    <div className="w-full max-w-md bg-white rounded-2xl filter drop-shadow-[4px_4px_8px_rgba(0,0,0,0.2)] p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-light text-red-600 mb-2">Welcome Back</h1>
        <p className="text-red-400 text-base">Sign in to your account</p>
      </div>

      {/* Form */}
      <form className="space-y-6" onSubmit={(e)=>handleSubmit(e)}>
        {/* Email Field */}
        <div className="space-y-2">
          <label htmlFor="username" className="block text-red-600 font-medium text-sm">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="Enter your username"
            className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
            required
            ref={username}
          />
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label htmlFor="password" className="block text-red-600 font-medium text-sm">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
            required
            ref={password}
          />
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <input
              id="remember"
              type="checkbox"
              className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500 focus:ring-2"
            />
            <label htmlFor="remember" className="text-sm text-gray-600">
              Remember me
            </label>
          </div>
          <a
            href="#"
            className="text-sm text-red-600 hover:text-red-700 hover:underline transition-colors duration-200"
          >
            Forgot password?
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
        >
          Log In
        </button>
      </form>

      {/* Sign Up Link */}
      <div className="text-center mt-6">
        <p className="text-gray-600">
          {"Don't have an account? "}
          <a
            href="#"
            className="text-red-600 hover:text-red-700 hover:underline font-medium transition-colors duration-200"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  </div>
  )
}

export default page
