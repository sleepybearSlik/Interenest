"use client"
import { AuthContext } from "@/Context/AuthContext";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useContext} from "react";
import { toast } from "react-toastify";

const page = () => {
  const {user} = useContext(AuthContext);
  const router = useRouter();
  const mutation = useMutation({
    mutationFn: async(boardData)=>{
      const res = await axios.post("/apis/createBoard", boardData);
      return res.data;
    },
    onSuccess:()=>{
      router.push(`/Profile/${user?._id}`)
    },
    onError:(error)=>{
      console.log(error),
      toast.error("Something went Wrong!!")
    }
  });

  const handleSubmit =(e)=>{
    e.preventDefault();
    const formData = new FormData(e.target);
    const data ={
      boardName: formData.get("boardName"),
      userId: user?._id
    }
    console.log(data)
    mutation.mutate(data);
  }

  
  return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light text-red-600 mb-2">
            Create Board
          </h1>
          <p className="text-red-400 text-base">Start organizing your ideas</p>
        </div>

        {/* Board Preview */}
        <div className="mb-8 flex justify-center">
          <div className="w-20 h-20 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
              />
            </svg>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={(e) => handleSubmit(e)}>
          {/* Board Name Field */}
          <div className="space-y-2">
            <label
              htmlFor="boardName"
              className="block text-red-600 font-medium text-sm"
            >
              Board Name
            </label>
            <input
              id="boardName"
              type="text"
              placeholder="Enter board name"
              className="w-full h-12 px-4 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400 transition-colors duration-200"
              required
              autoFocus
              name="boardName"
            />
            <p className="text-xs text-gray-500">
              Give your board a name that describes what you'll save to it
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 h-12 bg-red-600 hover:bg-red-700 text-white font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Create Board
            </button>
            <button
              type="button"
              className="flex-1 h-12 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Additional Info */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-500">
            You can always edit your board details later
          </p>
        </div>
      </div>
    </div>
  )
}

export default page
