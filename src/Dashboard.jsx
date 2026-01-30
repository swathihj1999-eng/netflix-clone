import React from 'react';

const Dashboard = ({ userEmail, onLogout }) => {
  const categories = [
    { title: "Trending Now", items: [1, 2, 3, 4, 5, 6] },
    { title: "Top Picks for You", items: [1, 2, 3, 4, 5, 6] },
    { title: "Action Movies", items: [1, 2, 3, 4, 5, 6] },
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-12 py-4 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-8">
          <h1 className="text-red-600 text-3xl font-bold uppercase tracking-tighter">Netflix</h1>
          <ul className="hidden md:flex gap-4 text-sm font-light">
            <li className="cursor-pointer hover:text-gray-300">Home</li>
            <li className="cursor-pointer hover:text-gray-300">TV Shows</li>
            <li className="cursor-pointer hover:text-gray-300">Movies</li>
          </ul>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm hidden sm:block">{userEmail}</span>
          <button 
            onClick={onLogout}
            className="bg-red-600 px-4 py-1 rounded text-sm font-semibold hover:bg-red-700 transition"
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Hero Banner */}
      <div className="relative h-[80vh] w-full bg-[url('https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent">
          <div className="flex flex-col justify-center h-full px-12 max-w-2xl gap-4">
            <h2 className="text-6xl font-bold">The Great Adventure</h2>
            <p className="text-lg text-gray-200">
              A thrilling journey through the unknown. Witness the spectacular visuals and 
              gripping storytelling in this Netflix Original.
            </p>
            <div className="flex gap-3">
              <button className="bg-white text-black px-8 py-2 rounded font-bold hover:bg-white/80 transition flex items-center gap-2">
                <span>▶</span> Play
              </button>
              <button className="bg-gray-500/70 text-white px-8 py-2 rounded font-bold hover:bg-gray-500/50 transition flex items-center gap-2">
                ⓘ More Info
              </button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#141414] to-transparent"></div>
      </div>

      {/* Movie Rows */}
      <div className="px-12 -mt-20 relative z-10 space-y-12 pb-20">
        {categories.map((cat) => (
          <div key={cat.title}>
            <h3 className="text-xl font-semibold mb-4 text-gray-200">{cat.title}</h3>
            <div className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth">
              {cat.items.map((item) => (
                <div 
                  key={item} 
                  className="min-w-[200px] h-[120px] bg-gray-800 rounded-sm hover:scale-110 transition-transform duration-300 cursor-pointer flex items-center justify-center text-xs text-gray-500 border border-gray-700"
                >
                  Movie Thumbnail
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;