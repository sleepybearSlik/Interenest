"use client";

import { AuthContext } from "@/Context/AuthContext";
import axios from "axios";
import Navbar from "@/Component/Navbar";

import Sidebar from "@/Component/Sidebar";
import React, { useContext, useState } from "react";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import InfiniteScroll from "react-infinite-scroll-component";
import Saveddatagroup from "@/Component/Saveddatagroup";

const page = () => {
  const { user } = useContext(AuthContext);
  const [clicked, setClicked] = useState("Solo");
  console.log(user._id);
  const fetchBoard = async () => {
    const res = await axios.get(`/apis/getUserBoard/${user?._id}`);
    return res.data;
  };
  const { data: data1 } = useQuery({
    queryKey: ["repoData"],
    queryFn: () => fetchBoard(),
    enabled: !!user?._id,
  });
  console.log(data1);
  let boardData
  if (data1) {
    boardData = data1.data;
    console.log("boardData:", boardData);
  } else {
    console.log("No board data yet - user not loaded or query failed");
  }
  const FetchPost = async ({ pageParam }) => {
    const res = await axios.get(`/apis/getPost/${user?._id}`, {
      params: { page: pageParam },
    });
    return res.data;
  };
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey: ["pinss"],
    queryFn: FetchPost,
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasMore ? pages.length + 1 : undefined,
  });

  const newData = data?.pages?.flatMap((page) => page.data) || [];
  // console.log(newData);

  if (status === "loading") return "Loading...";
  if (status === "error") return "Something Went Wrong!";
  return (
    <div className="flex gap-8">
      <Sidebar />
      <div className="w-[80%] flex flex-col gap-3">
        <Navbar />
        <p className="font-[Pinterestmd] text-3xl text-red-600 mx-12 ">
          Your Saved Ideas
        </p>
        <div className="flex gap-8 mx-12 my-10">
          <p
            className="font-[Pinterestmd] cursor-pointer"
            onClick={() => {
              setClicked("Solo");
            }}
          >
            Solo
          </p>
          <p
            className="font-[Pinterestmd] cursor-pointer"
            onClick={() => {
              setClicked("Group");
            }}
          >
            Group
          </p>
        </div>
        <div className="ml-12 px-4">
          {" "}
          {clicked === "Solo" ? (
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
                      <img
                        src={post?.img}
                        alt=""
                        className=" rounded-lg mb-4"
                      />
                    ) : (
                      <div key={idx}>Loading</div>
                    )
                  )
                ) : (
                  <div>Loading</div>
                )}
              </div>
            </InfiniteScroll>
          ) : (
            boardData ?
            (boardData.map((post,idx) => (
              <div
                className="flex flex-col gap-5 overflow-y-scroll custom-scroll1"
                key={post._id}
              >
                <Saveddatagroup post={post} />
              </div>
            ))):(<div> </div>)
          )}
        </div>
        <p className="font-[Pinterest] text-4xl text-red-600 m-12 px-10 ">
          HERE ARE YOUR ALL SHAMEFUL FUNNY IDEAS!!
        </p>
      </div>
    </div>
  );
};

export default page;
