import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "@/Context/AuthContext";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const BoardData = ({ postData }) => {
  const { user } = useContext(AuthContext);
  const queryClient = useQueryClient();


  // console.log(postData);
  const fetchBoard = async () => {
    const res = await axios.get(`apis/getUserBoard/${user?._id}`);
    return res.data;
  };
  const { isPending, error, data } = useQuery({
    queryKey: ["repoData"],
    queryFn: () => fetchBoard(),
  });

  const isPostSavedInBoard = (board) => {
    if (!board?.postArray || !postData?._id) return false;
    // const isSaved = board.postArray.includes(postData._id);
    console.log(board.boardName , board.postArray)
    const isSaved = board.postArray.filter((postId) => postId === postData._id);
    // console.log(isSaved.length > 0)
    return isSaved.length > 0;
  };

  const mutation = useMutation({
    mutationFn: async (postData) => {
      const res = await axios.post("apis/savePin", postData);
      return res.data;
    },
    onSuccess: (response) => {
      console.log("saved");
      console.log(response);
      // Invalidate and refetch the board data to update UI in real-time
      queryClient.invalidateQueries({ queryKey: ["repoData"] });
    },
    onError: (error) => {
      console.log(error.message);
    },
  });

  if (isPending) return "Loading...";

  if (error) return "An error has occurred: " + error.message;
  // console.log(data);
  const newData = data.data;
  // console.log(newData);
  const handleSave = (e, boardkey) => {
    e.preventDefault();
    console.log(boardkey);
    const payload = {
      boardId: boardkey,
      postId: postData._id,
    };
    mutation.mutate(payload);
  };

  return (
    <div className=" bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Vertical List of Boards */}
        <div className="space-y-4">
          {newData.map((board) => (
            <div
              key={board._id}
              className="bg-white rounded-lg shadow-lg p-4 hover:shadow-xl transition-shadow duration-300 flex items-center space-x-6 w-max max-w-xl"
            >
              {/* Board Image */}
              <div className="flex-shrink-0 w-20 h-20 bg-black rounded-md"></div>

              {/* Board Title */}
              <div className="flex-1">
                <h3 className="text-red-600 font-medium text-xl">
                  {board.boardName}
                </h3>
              </div>

              {/* Save Button */}
              <div className="flex-shrink-0">
                <button
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-6 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  onClick={(e) => handleSave(e, board._id)}
                >
                  {isPostSavedInBoard(board) ? "Unsave" : "Save"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BoardData;
