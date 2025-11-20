import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Header from "@/components/layout/Header";
import SearchBar from "@/components/ui/SearchBar";
import FilterPills from "@/components/ui/FilterPills";
import FeedCard from "@/components/feed/FeedCard";
import useFeedStore from "@/store/useFeedStore";
import useAuthStore from "@/store/useAuthStore";
import { HiChatAlt2 } from "react-icons/hi";
import { PiBellLight } from "react-icons/pi";
import { LuFilter } from "react-icons/lu";
import { HiSearch } from "react-icons/hi";

export default function Home() {
  const router = useRouter();
  const { feedItems, activeFilter, setActiveFilter, setFeedItems } =
    useFeedStore();
  const { isAuthenticated } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  // Mock data - Replace with API call later
  useEffect(() => {
    const mockFeedData = [
      {
        id: 1,
        type: "event",
        title: "Campus Music Festival",
        description: "Fri. University Auditorium",
        category: "Event",
        image: "/images/event1.jpg",
      },
      {
        id: 2,
        type: "product",
        title: "MacBook Air M2 (256GB)",
        description: "$1,099 — Slightly used, perfect condition",
        category: "Product",
        badge: "Used",
        image: "/images/macbook.jpg",
      },
      {
        id: 3,
        type: "event",
        title: "Campus Graduation Ceremony",
        description: "Sat, Nov 2 - University Main Hall",
        category: "Event",
        image: "/images/graduation.jpg",
      },
      {
        id: 4,
        type: "product",
        title: "Development Books (8)",
        description: "$200 - New",
        category: "Product",
        badge: "New",
        image: "/images/books.jpg",
      },
    ];

    setFeedItems(mockFeedData);
  }, [setFeedItems]);

  const filters = ["All", "Products", "Events", "Nearby"];

  // Filter feed items based on active filter
  const getFilteredItems = () => {
    if (activeFilter === "All") return feedItems;

    return feedItems.filter((item) => {
      if (activeFilter === "Products") return item.type === "product";
      if (activeFilter === "Events") return item.type === "event";
      if (activeFilter === "Nearby") return item.type === "nearby";
      return true;
    });
  };

  const filteredItems = getFilteredItems();

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header with Profile Avatar */}
      <header className="sticky z-40">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Profile Avatar */}
          <button
            onClick={() => router.push("/profile")}
            className="w-12 h-12 rounded-full bg-primary-purple hover:ring-2 hover:ring-primary-purple transition-all"
          />

          {/* Title */}
          <h1 className="text-xl font-semibold text-white">Home</h1>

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
      <div className="px-4 py-5 pb-20">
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

        {/* New Conversation Floating Button */}
        <button
          onClick={() => router.push("/messages")}
          className="fixed bottom-24 right-6 bg-linear-to-r from-primary-purple to-primary-pink p-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all z-50"
        >
          <HiChatAlt2 className="w-6 h-6 text-white" />
        </button>

        {/* Filter Pills */}
        <FilterPills
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        {/* Trending Events Section */}
        <div className="mt-6">
          <h2 className="text-white text-lg font-semibold mb-4">
            Trending Events
          </h2>

          {/* Trending Event Card - Large Single Card */}
          {filteredItems.length > 0 &&
            (activeFilter === "All" || activeFilter === "Events") && (
              <div
                onClick={() =>
                  router.push(
                    `/event/${
                      filteredItems.find((item) => item.type === "event")?.id
                    }`
                  )
                }
                className="relative shadow-2xl rounded-2xl overflow-hidden mb-3 cursor-pointer group"
              >
                {/* Event Badge */}
                <span className="absolute top-4 left-4 z-10 inline-block px-4 py-1.5 bg-primary-pink/55 rounded-full text-white text-xs font-semibold">
                  Event
                </span>

                {/* Gradient Background */}
                <div className="h-52 bg-linear-to-br from-[#3B2F6F] via-[#2D1F4F] to-[#4A1942] relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                </div>

                {/* Event Info */}
              </div>
            )}
          <div className="mx-2 bottom-4 left-4 right-4">
            <h3 className="text-white text-medium font-semibold mb-1">
              {filteredItems.find((item) => item.type === "event")?.title ||
                "Campus Music Festival"}
            </h3>
            <p className="text-gray-400 text-sm">
              {filteredItems.find((item) => item.type === "event")
                ?.description || "Fri. University Auditorium"}
            </p>
          </div>
        </div>

        {/* Marketplace Section */}
        <div className="mt-6">
          <h2 className="text-white text-lg font-semibold mb-4">Marketplace</h2>

          {/* Single Large Product Card (matching design) */}
          {filteredItems.length > 0 &&
            (activeFilter === "All" || activeFilter === "Products") && (
              <div
                onClick={() =>
                  router.push(
                    `/product/${
                      filteredItems.find((item) => item.type === "product")?.id
                    }`
                  )
                }
                className="relative shadow-2xl mb-3 rounded-2xl overflow-hidden cursor-pointer group bg-background-card"
              >
                {/* Product Badge */}
                <span className="absolute top-4 left-4 z-10 inline-block px-4 py-1.5 bg-accent-cyan/30 rounded-full text-white text-xs font-semibold">
                  Product
                </span>

                {/* Product Image Placeholder */}
                <div className="h-52 bg-linear-to-br from-[#2C3E50] via-[#34495E] to-[#1F2937] relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                </div>
              </div>
            )}
            {/* Product Info */}
                <div className="px-2">
                  <h3 className="text-white text-medium font-semibold mb-1">
                    {filteredItems.find((item) => item.type === "product")
                      ?.title || "MacBook Air M2 (256GB)"}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {filteredItems.find((item) => item.type === "product")
                      ?.description ||
                      "$1,099 — Slightly used, perfect condition"}
                  </p>
                </div>


          {/* Additional Products Grid (if needed) */}
          {activeFilter === "Products" && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              {filteredItems
                .filter((item) => item.type === "product")
                .slice(1) // Skip first product (already shown above)
                .map((item) => (
                  <FeedCard key={item.id} item={item} />
                ))}
            </div>
          )}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No items found</p>
          </div>
        )}
      </div>
    </div>
  );
}
