export default function NearbyMap({ users }) {
  return (
    <div className="relative w-full shadow-2xl h-80 rounded-2xl overflow-hidden bg-linear-to-br from-[#1e3a5f] via-[#2c5f8d] to-[#1a2942]
    hover:ring-2 hover:ring-white/50 transition-all group
    ">
      {/* Map Background (Simulated Earth View) */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Globe Effect */}
        <div className="relative w-full h-full">
          {/* Earth Gradient */}
          <div className="absolute inset-0 bg-linear-to-br from-[#20924d] via-[#1068b6] to-[#021127] opacity-80" />
          
          {/* Grid Lines (Simulating Map) */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            {/* Horizontal lines */}
            {[...Array(8)].map((_, i) => (
              <line
                key={`h-${i}`}
                x1="0"
                y1={i * 40}
                x2="100%"
                y2={i * 40}
                stroke="#4A90E2"
                strokeWidth="1"
              />
            ))}
            {/* Vertical lines */}
            {[...Array(8)].map((_, i) => (
              <line
                key={`v-${i}`}
                x1={i * 50}
                y1="0"
                x2={i * 50}
                y2="100%"
                stroke="#4A90E2"
                strokeWidth="1"
              />
            ))}
          </svg>

          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-radial from-[#4A90E2]/20 via-transparent to-transparent" />
          
          {/* User Location Pins */}
          {users.slice(0, 6).map((user, index) => {
            // Random positioning for demo
            const positions = [
              { top: '25%', left: '30%' },
              { top: '40%', left: '60%' },
              { top: '60%', left: '35%' },
              { top: '55%', left: '70%' },
              { top: '30%', left: '50%' },
              { top: '70%', left: '45%' },
            ];

            const position = positions[index] || positions[0];

            return (
              <div
                key={user.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 animate-pulse"
                style={{ top: position.top, left: position.left }}
              >
                {/* Pin */}
                <div className="relative">
                  {/* Outer Glow */}
                  <div className="absolute inset-0 w-8 h-8 bg-primary-purple rounded-full blur-md opacity-60" />
                  {/* Pin Circle */}
                  <div className="relative w-4 h-4 bg-linear-to-br from-primary-purple to-primary-pink rounded-full border-2 border-white shadow-lg" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Map Overlay Info */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
        <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
          <p className="text-white text-sm">
            {users.length} users nearby
          </p>
        </div>
      </div>
    </div>
  );
}