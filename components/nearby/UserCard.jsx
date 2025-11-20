import { useRouter } from 'next/router';
import { GoPerson } from "react-icons/go";

export default function UserCard({ user }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/profile/${user.id}`)}
      className="bg-background-navy shadow-2xl rounded-2xl py-4 px-3 cursor-pointer hover:ring-2 hover:ring-primary-purple transition-all group"
    >
      {/* Badge */}
      <div className="mb-3">
        <span className="inline-block px-2 py-1 bg-accent-cyan/25 rounded-full text-white text-xs font-semibold">
          Person
        </span>
      </div>

      {/* Avatar */}
      <div className="flex justify-center mb-3">
        <div className="w-20 h-20 rounded-full bg-background-card">
          <span className='text-purple-600'>
            <GoPerson className="w-12 h-12 m-4" />
          </span>
          
        </div>
      </div>

      {/* User Info */}
      <div className="text-center">
        <h3 className="text-white font-bold text-base mb-1 group-hover:text-primary-purple transition-colors">
          {user.name}
        </h3>
        <p className="text-gray-400 text-sm mb-1">{user.distance}</p>
        <span className="inline-block px-3 py-1 bg-primary-purple/20 rounded-full text-primary-purple text-xs font-semibold">
          {user.type}
        </span>
      </div>
    </div>
  );
}