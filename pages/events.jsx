import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { HiSearch, HiFilter, HiBell } from 'react-icons/hi';
import { LuFilter } from "react-icons/lu";
import { PiBellLight } from "react-icons/pi";
import useEventsStore from '@/store/useEventsStore';
import EventCard from '@/components/events/EventCard';
import EventFilter from '@/components/events/EventFilter';

export default function Events() {
  const router = useRouter();
  const { events, categories, activeCategory, setActiveCategory, setEvents, searchQuery, setSearchQuery } = useEventsStore();

  // Mock data - Replace with API call later
  useEffect(() => {
    const mockEvents = [
      {
        id: 1,
        title: 'Campus Graduation Ceremony',
        date: 'Sat, Nov 2',
        location: 'University Main Hall',
        category: 'Campus',
        type: 'Event',
        image: '/images/graduation.jpg',
      },
      {
        id: 2,
        title: 'Freshers\' Turn Up',
        date: 'Fri, Nov 8',
        location: 'Student Lounge Hall',
        category: 'Parties',
        type: 'Party',
        image: '/images/party.jpg',
      },
    ];

    setEvents(mockEvents);
  }, [setEvents]);

  // Filter events
  const filteredEvents = events.filter(event => {
    const matchesCategory = activeCategory === 'All' || event.category === activeCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background-dark">
      {/* Header */}
      <header className="sticky z-40">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Profile Avatar */}
          <button
            onClick={() => router.push('/profile')}
            className="w-12 h-12 rounded-full bg-primary-purple hover:ring-2 hover:ring-primary-purple transition-all"
          />

          {/* Title */}
          <h1 className="text-xl font-semibold text-white">Events</h1>

          {/* Notification Bell */}
          <button
            onClick={() => router.push('/notifications')}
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
              placeholder="Search for Events or Universities"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 py-3.5 bg-[#2D3748] text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-purple placeholder-gray-400"
            />
            <LuFilter className=" absolute stroke-2 z-40 w-5 h-5 right-3 top-[17px] text-gray-400 hover:text-white transition-colors" />
          </div>
          
        </div>

        {/* Category Filter */}
        <EventFilter 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Events List */}
        <div className="space-y-4 mt-6">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No events found</p>
          </div>
        )}
      </div>
    </div>
  );
}