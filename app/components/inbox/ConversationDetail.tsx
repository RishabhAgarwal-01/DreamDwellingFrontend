// import React from "react";

// const ConversationDetail = () => {
//   return (
//     <div className="max-h-[400px] overflow-auto flex flex-col space-y-4">

//       <div
//         // key={index}
//         className="w-[80%]py-4 px-6 rounded-xl mr-[40%] bg-gray-200"
//       >
//         <p className="font-bold text-gray-500">Created By</p>
//         <p>bjbnndkjgkna;kdm</p>
//       </div>

//       <div
//         // key={index}
//         className="w-[80%]py-4 px-6 rounded-xl ml-[40%] bg-blue-200"
//       >
//         <p className="font-bold text-gray-500">My name</p>
//         <p>jbugiuhbohiajgipaj</p>
//       </div>

//     </div>
//   );
// };

// export default ConversationDetail;

"use client";

import React from "react";
import CustomButton from "../forms/CustomButton";

const ConversationDetail = () => {
  return (
    <>
      <div className="max-h-[400px] overflow-auto flex flex-col gap-4 p-4">
        {/* Message from Other */}
        <div className="max-w-[70%] self-start bg-gray-100 rounded-xl px-6 py-4 shadow-sm">
          <p className="text-sm font-medium text-gray-500 mb-1">Created By</p>
          <p className="text-gray-800 break-words">
            This is a very long message example that should wrap to the next
            line instead of causing horizontal scroll. Even
            thisverylongwordwithoutanyspaceswillwrap thanks to Tailwind’s
            break-words.
          </p>
        </div>

        {/* Message from Me */}
        <div className="max-w-[70%] self-end bg-blue-100 rounded-xl px-6 py-4 shadow-sm">
          <p className="text-sm font-medium text-gray-500 mb-1">My Name</p>
          <p className="text-gray-800 break-words">
            Here’s another long message that shows wrapping works beautifully.
            Chat bubbles should stay within width and wrap neatly.
          </p>
        </div>
      </div>

      <div className="mt-4 py-4 px-6 flex border border-gray-300 space-x-4 rounded-xl">
        <input
          type="text"
          placeholder="Type your message..."
          className="w-full p-2 bg-gray-200 rounded-xl"
        //   value={newMessage}
        //   onChange={(e) => setNewMessage(e.target.value)}
        />

        <CustomButton
          label="Send"
          onClick={()=> console.log('Clicked')}
          className="w-[130px]"
        />
      </div>
    </>
  );
};

export default ConversationDetail;
