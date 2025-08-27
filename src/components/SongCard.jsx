// components/SongCard.jsx
// src/components/SongCard.jsx
export default function SongCard({ title, artist }) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 transform transition-all duration-300">
      <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
        {/* Aquí podría ir portada o iniciales */}
        {title.charAt(0)}
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-400">{artist}</p>
      </div>
    </div>
  );
}
