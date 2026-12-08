
import { useState } from "react";

export default function Chercher(props) {
  const [loading, setLoading] = useState(false);

  async function rechercher(x) {
    props.setchercher(x);

    
if (!x.trim()) {
  props.setsong(props.allSongs);
  props.setnmb(false);
  return;
}
    

    const b = "https://api.audius.co/v1";
    const APP = "Music React darija";
    const KEY = import.meta.env.VITE_AUDIUS_KEY;
    const q = `app_name=${APP}&api_key=${KEY}`;

    try {
      setLoading(true);

      const res = await fetch(
        `${b}/tracks/search?query=${encodeURIComponent(x)}&${q}`
      );

      if (!res.ok) {
        throw new Error("Erreur API");
      }

      const rr = await res.json();

      const musicChercher = rr.data || [];

      props.setsong(musicChercher);
      props.setnmb(musicChercher.length > 0);

    } catch (error) {
      console.log(error);
      props.setsong([]);
      props.setnmb(false);

    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <label>Chercher une musique</label>

      <input
        type="text"
        value={props.chercher}
        onChange={(e) => rechercher(e.target.value)}
        placeholder="Search music..."
      />

      {loading && <p>Loading...</p>}

      <br />
      <hr />
    </>
  );
}
