import { songs } from "./mockSongs.jsx";  // 
import SongCard from "../components/SongCard.jsx";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {songs.map(song => <SongCard key={song.id} {...song} />)}
    </div>
  );
}
