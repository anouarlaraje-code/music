import { useEffect, useState } from "react";

const BASE = "https://api.audius.co/v1";
const APP = "Music React Darija";
const KEY = import.meta.env.VITE_AUDIUS_KEY;

const qs = `app_name=${APP}&api_key=${KEY}`;

export default function MusicPlayer() {
  const [tracks, setTracks] = useState([]);
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const load = async (url) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Erreur " + res.status);
      const json = await res.json();
      setTracks(json.data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(`${BASE}/tracks/trending?${qs}`);
  }, []);

  const search = (e) => {
    e.preventDefault();
    if (!query.trim()) return load(`${BASE}/tracks/trending?${qs}`);
    load(`${BASE}/tracks/search?query=${encodeURIComponent(query)}&${qs}`);
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 20 }}>
      <h1>🎵 Music React</h1>

      <form onSubmit={search} style={{ display: "flex", gap: 8 }}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher une musique..."
          style={{ flex: 1, padding: 8 }}
        />
        <button type="submit">Chercher</button>
      </form>

      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {current && (
        <div style={{ margin: "20px 0", padding: 12, background: "#f3f0ff", borderRadius: 8 }}>
          <strong>{current.title}</strong> — {current.user.name}
          <audio
            key={current.id}
            controls
            autoPlay
            style={{ width: "100%", marginTop: 8 }}
            src={`${BASE}/tracks/${current.id}/stream?${qs}`}
          />
        </div>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tracks.map((t) => (
          <li
            key={t.id}
            onClick={() => setCurrent(t)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: 8,
              cursor: "pointer",
              borderBottom: "1px solid #eee",
            }}
          >
            <img
              src={t.artwork?.["150x150"]}
              alt=""
              width={50}
              height={50}
              style={{ borderRadius: 6, objectFit: "cover" }}
            />
            <div>
              <div>{t.title}</div>
              <small>{t.user.name}</small>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}