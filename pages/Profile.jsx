import React, { useState } from "react";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("listings");

  const sampleItems = [
    {
      id: 1,
      title: "Study Desk",
      desc: "Gently used wooden study desk in great condition.",
      img: "/images/desk.jpg",
    },
    {
      id: 2,
      title: "Lamp",
      desc: "Minimalist bedside lamp with warm light tone.",
      img: "/images/lamp.jpg",
    },
    {
      id: 3,
      title: "Campus Hoodie",
      desc: "Blue VENGO hoodie, size M, barely worn.",
      img: "/images/hoodie.jpg",
    },
    {
      id: 4,
      title: "Textbooks Bundle",
      desc: "Engineering textbooks - all in good shape.",
      img: "/images/books.jpg",
    },
  ];

  return (
    <div className="min-h-screen 
    bg-black/95
    flex justify-center py-6">
      <div className="bg-[linear-gradient(115deg,rgba(1,7,51,1)_30%,rgba(87,0,150,1)_71%,rgba(116,0,158,1)_90%)] 
      w-full max-w-sm rounded-3xl shadow-sm overflow-hidden">
        <div><p className="text-lg text-center font-semibold text-white mt-8 mb-3">Profile</p></div>
        {/* Header / Profile Info */}
        <div className="bg-[#1a143e] flex items-center gap-3 text-center pt-6 pb-4 rounded-xl">
          <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg mb-3 ml-4">
            <img
              src="../profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Ibrahim Musa Sumayin</h2>
            <p className="text-gray-500 text-left pl-2">@Ibrahimvengo</p>
            <p className="text-gray-500 text-left text-[10px] mt-1">"Building VENGO - One pixel at a time."</p>
            <div className="bg-[linear-gradient(90deg,rgba(152,38,223,1)_42%,rgba(199,97,199,1)_91%)]
            mt-3 px-3 py-1
            text-white text-sm font-medium
            rounded-4xl w-40 mx-auto hover:bg-amber-600 cursor-pointer">
                <p>Edit Profile</p>
            </div>
          </div>
          
        </div>

        {/* Tabs */}
        <div className="flex justify-around py-3 border-b border-gray-200 text-sm font-medium text-gray-500">
          {["listings", "events", "saved"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`capitalize pb-2 ${
                activeTab === tab
                  ? "text-blue-600 border-b-2 border-blue-600"
                  : "hover:text-gray-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-2 gap-4 p-4">
          {sampleItems.map((item) => (
            <div
              key={item.id}
              className="bg-gray-50 rounded-xl shadow-sm p-2 flex flex-col"
            >
              <div className="w-full h-28 rounded-lg overflow-hidden mb-2">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-sm font-semibold text-gray-700 truncate">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 leading-tight line-clamp-2">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
