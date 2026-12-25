import "./App.css";
import { useState, useEffect } from "react";
import List from "./components/MusicList.jsx";
import Chercher from "./components/SearchBar.jsx";
import Play from "./components/Player.jsx"
function App() {
  const b = "https://api.audius.co/v1";
  const APP = "Music React darija";
  const KEY = import.meta.env.VITE_AUDIUS_KEY;
  const q = `app_name=${APP}&api_key=${KEY}`;

  const [chercher, setchercher] = useState("");
  const [song, setsong] = useState([]);
  const [allSongs, setAllSongs] = useState([]);
  const [loading, setloading] = useState(false);
  const [nmb,setnmb]=useState(true);
  const [current,setcurrent]=useState(null);

  async function load(url) {
    setloading(true);

    try {
      const res = await fetch(url);
      const json = await res.json();
      const music=json.data || [];
      setAllSongs(music );
      setsong(music);
    } catch (error) {
      console.log(error);
    } finally {
      setloading(false);
    }
  }

  useEffect(() => {
    load(`${b}/tracks/trending?${q}`);
  }, []);
console.log("ALL SONGS:", allSongs.map(s => s.id));
console.log("CURRENT SONGS:", song.map(s => s.id));
  return (
    <div>
      <h1>My Music Player</h1>

      <Chercher
        chercher={chercher}
        setchercher={setchercher}
        setsong={setsong}
        allSongs={allSongs}
        setnmb={setnmb}
      />
    <Play
  current={current}
  BASE={b}
  qs={q}
/>
      {loading ? (
        <p>Loading...</p>
      ) : (
        nmb ?
        <List musics={song} setcurrent={setcurrent} current={current}/>
 : "music introuvable !!"      )}


    </div>
  );
}

export default App;
