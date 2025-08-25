'use client'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import axios from 'axios';
import React from 'react'
const page = () => {
  const router = useRouter();
  const mutation = useMutation({
    mutationFn: async (registerData)=>{
      const res = await axios.post('/apis/registerUser', registerData);
      return res.data;
    },
    onSuccess: ()=>{
      toast.success("User registered successfully");
      router.push("/Login")
    },
    onError:(error)=>{
      toast.error(error.response?.data?.message);
    }

  })
const handleSubmit = (e) =>{
    e.preventDefault();
    const formData = new FormData(e.target);
    if(formData.get("password") !== formData.get("repassword")){
      alert("passwords do not match");
      return;
    }
    const data = {
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
    }
    mutation.mutate(data);
}



  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 ">
    <div className="w-full max-w-md bg-white rounded-2xl filter drop-shadow-[4px_4px_8px_rgba(0,0,0,0.2)] p-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-light text-red-600 mb-2">Create a new account</h1>
        <p className="text-red-400 text-base">Sign up to your account</p>
      </div>

      {/* Form */}
      <form className="space-y-6" onSubmit={(e)=>handleSubmit(e)}>
        {/* Email Field */}
        <div className="space-y-2">
          <label htmlFor="username" className="block text-red-600 font-medium text-sm">
            Username
          </label>
          <input
            name='username'
            id="username"
            type="text"
            placeholder="Enter your username"
            className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-red-600 font-medium text-sm">
            Email Address
          </label>
          <input
            name='email'
            id="email"
            type="email"
            placeholder="Enter your email address"
            className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
            required
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="repassword" className="block text-red-600 font-medium text-sm">
            Re Password
          </label>
          <input
            name='repassword'
            id="repassword"
            type="password"
            placeholder="ReEnter your password"
            className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
            required
          />
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <label htmlFor="password" className="block text-red-600 font-medium text-sm">
            Password
          </label>
          <input
            name='password'
            id="password"
            type="password"
            placeholder="Enter your password"
            className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
            required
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
          Sign In
        </button>
      </form>

      {/* Sign Up Link */}
      <div className="text-center mt-6">
        <p className="text-gray-600">
          {"Have an account? "}
          <a
            href="#"
            className="text-red-600 hover:text-red-700 hover:underline font-medium transition-colors duration-200"
          >
            Log In
          </a>
        </p>
      </div>
    </div>
  </div>
  )
}

export default page
