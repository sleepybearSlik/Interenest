"use client";
import Navbar from "@/Component/Navbar";
import Sidebar from "@/Component/Sidebar";
import React, { useContext, useRef, useState } from "react";
import Upload from "../../../Component/Upload";
import ArrowCircleUpIcon from "@mui/icons-material/ArrowCircleUp";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/Context/AuthContext";

const page = () => {
  const [clicked, setClicked] = useState("");
  const {user} = useContext(AuthContext)
  const router = useRouter();
  const uploadRef = useRef();
  const mutation = useMutation({
    mutationFn: async (postData) => {
      const res = await axios.post("apis/createPost", postData);
      return res.data;
    },
    onSuccess: (data) => {
      console.log("Server response:", data);
      toast("Post created sucessfully");
      router.push(`/singlepost/${data?.data?._id}`);
    },
    onError: (error) => {
      toast.error("Something went wrong!");
      console.log(error.message);
    },
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    let postImageUrl = null;
    const uploadedFile = await uploadRef.current.upload();
    if (uploadedFile) {
      postImageUrl = uploadedFile.url;
    }

    const data = {
      title: formData.get("title"),
      desc: formData.get("desc"),
      link: formData.get("link"),
      img: postImageUrl,
      userId: user?._id
    };
    mutation.mutate(data);
  };
  return (
    <div className="flex gap-8">
      <Sidebar />
      <div className="w-[80%] flex flex-col gap-3 ">
        <Navbar />
        <p className="font-[Pinterest] my-4 text-red-600 px-14 text-4xl">
          {" "}
          Create Pin
        </p>
        <form
          className="h-full md:flex md:flex-row block justify-center gap-10 pr-4"
          onSubmit={(e) => handleSubmit(e)}
        >
          <Upload
            ref={uploadRef}
            className="h-96 mb-10 md:h-11/12 rounded-3xl bg-[#dbdbe0] flex flex-col gap-3 items-center justify-center basis-[35%] filter drop-shadow-[4px_4px_8px_rgba(0,0,0,0.4)]"
          >
            <ArrowCircleUpIcon className="text-[#000000]" />

            <p className="font-[Pinterest] sm:text-lg md:text-xl text-base text-center px-4 w-full max-w-md">
              Choose a file or drag and drop it here
            </p>
            <p className="text-center text-sm relative top-[15vh] md:top-[22vh] px-4">
              We recommend using high quality .jpg files less than 20 MB
            </p>
          </Upload>
          <div className=" flex flex-col gap-6 basis-[55%] justify-center items-center">
            <div
              className={`${
                clicked === "Title" ? "h-40 w-[100%]" : "h-32 w-[95%]"
              } flex flex-col justify-center gap-2  rounded-xl px-4 text-black bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] transition-all duration-500`}
            >
              <p className="font-[Pinterest]">Title</p>
              <input
                type="text"
                placeholder="Add a title to your pin"
                className="outline-none"
                onClick={() => setClicked("Title")}
                name="title"
              />
            </div>
            <div
              className={`${
                clicked === "Description" ? "h-40 w-[100%]" : "h-37 w-[95%]"
              } flex flex-col justify-evenly gap-2 outline-1 outline-white rounded-xl px-4 text-black bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] transition-all duration-500`}
            >
              <p className="font-[Pinterest]">Description</p>
              <input
                type="text"
                placeholder="Add a detail description of your pin"
                className="outline-none"
                onClick={() => setClicked("Description")}
                name="desc"
              />
            </div>
            <div
              className={`${
                clicked === "Link" ? "h-40 w-[100%]" : "h-32 w-[95%]"
              } flex flex-col justify-center gap-2 outline-1 outline-white rounded-xl px-4 text-black bg-white filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)] transition-all duration-500`}
            >
              <p className="font-[Pinterest]">Link</p>
              <input
                type="text"
                placeholder="Add a Link"
                className="outline-none"
                onClick={() => setClicked("Link")}
                name="link"
              />
            </div>
            <button type="Submit" className="font-[Pinterestmd] px-3 py-2 text-red-600 bg-[#FFFFFF] rounded-2xl filter drop-shadow-[4px_4px_2px_rgba(0,0,0,0.2)]">
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default page;
