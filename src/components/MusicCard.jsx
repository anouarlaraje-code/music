import { useState } from "react";
import Play from "./Player"
export default function Card({song,setcurrent,current}){
      const b = "https://api.audius.co/v1";
  const APP = "Music React darija";
  const KEY = import.meta.env.VITE_AUDIUS_KEY;
  const q = `app_name=${APP}&api_key=${KEY}`;
    return (<>
    <img src={song.artwork?.["150x150"]} alt={song.title} />
    <div>
        <h3>{song.title}</h3>
        <p>{song.user?.name}</p>
    </div>
    <button onClick={() => setcurrent(song)}>
  {current?.id === song.id ? "⏸ Pause" : "▶ Play"}
</button>
    <br />
    <hr />
    </>)
}