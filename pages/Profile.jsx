// FIRST VERSION/////

// import React, { useState } from "react";

// export default function Profile() {
//   const [activeTab, setActiveTab] = useState("listings");

//   const sampleItems = [
//     {
//       id: 1,
//       title: "Study Desk",
//       desc: "Gently used wooden study desk in great condition.",
//       img: "/images/desk.jpg",
//     },
//     {
//       id: 2,
//       title: "Lamp",
//       desc: "Minimalist bedside lamp with warm light tone.",
//       img: "/images/lamp.jpg",
//     },
//     {
//       id: 3,
//       title: "Campus Hoodie",
//       desc: "Blue VENGO hoodie, size M, barely worn.",
//       img: "/images/hoodie.jpg",
//     },
//     {
//       id: 4,
//       title: "Textbooks Bundle",
//       desc: "Engineering textbooks - all in good shape.",
//       img: "/images/books.jpg",
//     },
//   ];

//   return (
//     <div className="min-h-screen 
//     bg-black/95
//     flex justify-center py-6">
//       <div className="bg-[linear-gradient(115deg,rgba(1,7,51,1)_30%,rgba(87,0,150,1)_71%,rgba(116,0,158,1)_90%)] 
//       w-full max-w-sm rounded-3xl shadow-sm overflow-hidden">
//         <div><p className="text-lg text-center font-semibold text-white mt-8 mb-3">Profile</p></div>
//         {/* Header / Profile Info */}
//         <div className="bg-[#1a143e] flex items-center gap-3 text-center pt-6 pb-4 rounded-xl">
//           <div className="w-24 h-24 rounded-full overflow-hidden shadow-lg mb-3 ml-4">
//             <img
//               src="../profile.jpg"
//               alt="Profile"
//               className="w-full h-full object-cover"
//             />
//           </div>
//           <div>
//             <h2 className="text-lg font-semibold text-white">Ibrahim Musa Sumayin</h2>
//             <p className="text-gray-500 text-left pl-2">@Ibrahimvengo</p>
//             <p className="text-gray-500 text-left text-[10px] mt-1">"Building VENGO - One pixel at a time."</p>
//             <div className="bg-[linear-gradient(90deg,rgba(152,38,223,1)_42%,rgba(199,97,199,1)_91%)]
//             mt-3 px-3 py-1
//             text-white text-sm font-medium
//             rounded-4xl w-40 mx-auto hover:bg-amber-600 cursor-pointer">
//                 <p>Edit Profile</p>
//             </div>
//           </div>
          
//         </div>

//         {/* Tabs */}
//         <div className="flex justify-around py-3 border-b border-gray-200 text-sm font-medium text-gray-500">
//           {["listings", "events", "saved"].map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`capitalize pb-2 ${
//                 activeTab === tab
//                   ? "text-blue-600 border-b-2 border-blue-600"
//                   : "hover:text-gray-700"
//               }`}
//             >
//               {tab}
//             </button>
//           ))}
//         </div>

//         {/* Content Grid */}
//         <div className="grid grid-cols-2 gap-4 p-4">
//           {sampleItems.map((item) => (
//             <div
//               key={item.id}
//               className="bg-gray-50 rounded-xl shadow-sm p-2 flex flex-col"
//             >
//               <div className="w-full h-28 rounded-lg overflow-hidden mb-2">
//                 <img
//                   src={item.img}
//                   alt={item.title}
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <h3 className="text-sm font-semibold text-gray-700 truncate">
//                 {item.title}
//               </h3>
//               <p className="text-xs text-gray-500 leading-tight line-clamp-2">
//                 {item.desc}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

/////SECOND VERSION/////


import { useState } from 'react';
import { useRouter } from 'next/router';
import useAuthStore from '@/store/useAuthStore';

export default function Profile() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState('Listings');

  const tabs = ['Listings', 'Events', 'Saved'];

  // Mock data
  const listings = [
    { id: 1, title: 'Macbook Air 2015 (256)', price: 200, condition: 'Used', image: '💻' },
    { id: 2, title: 'Development Books(8)', price: 200, condition: 'New', image: '📚' },
    { id: 3, title: 'iPhone 16(256)', price: 450, condition: 'Used', image: '📱' },
    { id: 4, title: 'Olive Summer Dress', price: 70, condition: 'New', image: '👗' },
  ];

  return (
    <div className="min-h-screen bg-background-dark pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-dark border-background-card">
        <div className="flex items-center justify-center h-16 px-4">
          <h1 className="text-xl font-semibold text-white">Profile</h1>
        </div>
      </header>

      {/* Profile Card */}
      <div className="mx-4 mt-6 p-6 bg-background-navy rounded-2xl">
        <div className="flex flex-col items-center">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-linear-to-br from-primary-purple to-primary-pink mb-4" />

          {/* User Info */}
          <h2 className="text-white text-xl font-bold mb-1">
            {user?.name || 'Ibrahim Musa Sumayin'}
          </h2>
          <p className="text-gray-400 text-sm mb-2">
            {user?.username || '@ibrahimvengo'}
          </p>
          <p className="text-gray-400 text-sm text-center mb-4">
            "Building VENGO - one pixel at a time."
          </p>

          {/* Edit Profile Button */}
          <button
            onClick={() => router.push('/profile-setup')}
            className="w-full py-3 bg-linear-to-r from-primary-purple to-[#6701ac] rounded-full text-white font-sm hover:shadow-xl transition-all"
          >
            Edit Profile
          </button>
        </div>

        {/* Stats */}
        <div className="flex justify-around mt-6 pt-6 border-background-dark">
          <div className="text-center">
            <p className="text-white text-2xl font-bold">12</p>
            <p className="text-gray-400 text-sm">Listings</p>
          </div>
          <div className="text-center">
            <p className="text-white text-2xl font-bold">15</p>
            <p className="text-gray-400 text-sm">Events joined</p>
          </div>
          <div className="text-center">
            <p className="text-white text-2xl font-bold">9</p>
            <p className="text-gray-400 text-sm">Connections</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-around border-background-card mt-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-4 text-sm font-semibold transition-colors relative ${
              activeTab === tab ? 'text-primary-purple' : 'text-gray-400'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute w-5 rounded-full bottom-1 left-[42%] right-0 h-1 bg-primary-purple" />
            )}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {activeTab === 'Listings' && (
          <div className="grid grid-cols-2 gap-4">
            {listings.map((item) => (
              <div
                key={item.id}
                onClick={() => router.push(`/product/${item.id}`)}
                className="bg-background-navy rounded-2xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary-purple transition-all"
              >
                <div className="relative h-40 bg-background-card flex items-center justify-center text-4xl">
                  {item.image}
                  <div className="absolute -top-1 left-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-white text-xs font-semibold ${
                      item.condition === 'New' ? 'bg-accent-cyan/30' : 'bg-primary-purple/30'
                    }`}>
                      {item.condition}
                    </span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-white font-semibold text-sm mb-1 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-xs">
                    ${item.price} - {item.condition === 'New' ? 'New' : 'Slightly used'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Events' && (
          <div className="text-center py-12">
            <p className="text-gray-400">No events yet</p>
          </div>
        )}

        {activeTab === 'Saved' && (
          <div className="text-center py-12">
            <p className="text-gray-400">No saved items yet</p>
          </div>
        )}
      </div>
    </div>
  );
}