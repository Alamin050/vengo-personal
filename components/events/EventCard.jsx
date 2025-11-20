import { useRouter } from "next/router";

export default function EventCard({ event }) {
  const router = useRouter();

  return (
    <>
      <div
        onClick={() => router.push(`/event/${event.id}`)}
        className="relative shadow-2xl rounded-2xl overflow-hidden cursor-pointer group"
      >
        {/* Event Badge */}
        <span
          className={`absolute top-4 left-4 z-10 inline-block px-4 py-1.5 rounded-full text-white text-xs font-semibold ${
            event.type === "Party"
              ? "bg-accent-cyan/40"
              : "bg-primary-pink"
          }`}
        >
          {event.type}
        </span>

        {/* Image/Gradient Background */}
        <div className="h-48 bg-linear-to-br from-[#3B2F6F] via-[#2D1F4F] to-[#4A1942] relative">
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
        </div>
      </div>
      {/* Event info */}
      <div className=" px-2 bottom-4 left-4 right-4">
        <h3 className="text-white text-xl font-bold mb-1">{event.title}</h3>
        <p className="text-gray-300 text-sm">
          {event.date} - {event.location}
        </p>
      </div>
    </>
  );
}
