"use client";

import Navbar from "@/Component/Navbar";
import Sidebar from "@/Component/Sidebar";
import { AuthContext } from "@/Context/AuthContext";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/router";
import React, { useContext, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import BoardData from "../Component/BoardData";

const page = () => {
  const { user } = useContext(AuthContext);
  const [openIndex, setOpenIndex] = useState(null);
  const FetchPost = async (pageParam) => {
    const res = await axios.get("apis/getAllPost", {
      params: { page: pageParam },
    });
    // console.log(res.data);
    return res.data;
  };
  // const SavePost = async ()=>{
  //   const res = await 
  // }
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["pins"],
    queryFn: ({ pageParam = 1 }) => FetchPost(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasMore ? pages.length + 1 : undefined,
  });
  const newData = data?.pages?.flatMap((page) => page.posts) || [];

  if (status === "loading") return "Loading...";
  if (status === "error") return "Something Went Wrong!";

 

  return (
    <div>
      <div className="flex gap-8">
        <Sidebar />
        <div className="w-[80%] flex flex-col  ">
          <Navbar />
          <div className=" px-4 ">
            <InfiniteScroll
              dataLength={newData.length} //This is important field to render the next data
              next={fetchNextPage}
              hasMore={!!hasNextPage}
              loader={<h4>Loading More Posts...</h4>}
              endMessage={
                <p>
                  <b>All Pins Loaded!</b>
                </p>
              }
            >
              <div className="columns-[300px]">
                {data ? (
                  newData.map((post, idx) =>
                    post && post._id ? (
                      <div key={idx} className="relative mb-4">
                        {/* Image with overlay - Remove flex container */}
                        <div className="relative">
                          <img
                            src={post?.img}
                            alt=""
                            className="rounded-lg w-full h-auto"
                          />
                          <div className="absolute bottom-2 right-2">
                            <div
                              className="bg-red-600 bg-opacity-50 text-white text-base px-2 py-1 rounded-lg cursor-pointer"
                              onClick={() =>
                                setOpenIndex(openIndex === idx ? null : idx)
                              }
                            >
                              Save
                            </div>

                            {/* Side panel positioned absolutely */}
                            {openIndex === idx && (
                              <div className="absolute right-0 top-full mt-2 w-max h-60 bg-white border border-gray-300 rounded p-2 shadow-lg z-10 overflow-scroll">
                                <BoardData postData={post}/>
                                {/* Add more info or buttons here */}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div key={idx}>Loading</div>
                    )
                  )
                ) : (
                  <div>Loading</div>
                )}
              </div>
            </InfiniteScroll>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
