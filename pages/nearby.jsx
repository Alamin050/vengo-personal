import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { HiSearch, HiFilter, HiBell } from "react-icons/hi";
import { LuFilter } from "react-icons/lu";
import { PiBellLight } from "react-icons/pi";
import NearbyMap from "@/components/nearby/NearbyMap";
import UserCard from "@/components/nearby/UserCard";

export default function Nearby() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [nearbyUsers, setNearbyUsers] = useState([]);

  const filters = ["All", "People", "Places", "University"];

  // Mock data - Replace with API call later
  useEffect(() => {
    const mockUsers = [
      {
        id: 1,
        name: "Hanif",
        username: "@hanif",
        distance: "300m away",
        type: "Student",
        avatar: null,
      },
      {
        id: 2,
        name: "Fadila",
        username: "@fadila",
        distance: "1km away",
        type: "Student",
        avatar: null,
      },
    ];

    setNearbyUsers(mockUsers);
  }, []);

  // Filter users
  const filteredUsers = nearbyUsers.filter((user) => {
    const matchesSearch = user.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter = activeFilter === "All" || activeFilter === "People";
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="sticky z-40">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Profile Avatar */}
          <button
            onClick={() => router.push("/profile")}
            className="w-12 h-12 rounded-full bg-primary-purple hover:ring-2 hover:ring-primary-purple transition-all"
          />

          {/* Title */}
          <h1 className="text-xl font-semibold text-white">Nearby</h1>

          {/* Notification Bell */}
          <button
            onClick={() => router.push("/notifications")}
            className="text-white hover:text-gray-300 transition-colors"
          >
            <PiBellLight className="w-7 h-7" />
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-5 pb-24">
        {/* Search Bar */}
        <div className="relative flex items-center gap-2 mb-6">
          <div className="flex-1 relative">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for products or sellers"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 py-3.5 bg-[#2D3748] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-400"
            />
            <LuFilter className=" absolute stroke-2 z-40 w-5 h-5 right-3 top-[17px] text-gray-400 hover:text-white transition-colors" />
          </div>
        </div>

        {/* Filter Pills */}
        <div className="px-0.5 mb-4">
          <div className="flex gap-3 overflow-x-auto hide-scrollbar">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 shadow-black/30 rounded-full font-sm whitespace-nowrap transition-all ${
                  activeFilter === filter
                    ? "bg-linear-to-r from-primary-purple to-primary-pink text-white shadow-lg"
                    : "bg-[#2D3748] text-gray-400 hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Map Section */}
        <div className="px-1 mb-5">
          <NearbyMap users={filteredUsers} />
        </div>

        {/* Nearby Users List */}
        <div className="px-1">
          <div className="grid grid-cols-2 gap-4">
            {filteredUsers.map((user) => (
              <UserCard key={user.id} user={user} />
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredUsers.length === 0 && (
          <div className="text-center py-12 px-4">
            <p className="text-gray-400">No nearby users found</p>
          </div>
        )}
      </div>
    </div>
  );
}
