
export default function List({ musics, setcurrent, current }) {
  return (
    <div className="music-grid">
      {musics.map((song) => (
        <div
          className="music-card"
          key={song.id}
          onClick={() => setcurrent(song)}
        >
          <img
            src={song.artwork?.['480x480']}
            alt={song.title}
          />

          <h3>{song.title}</h3>
          <p>{song.user?.name}</p>

          <button>
            {current?.id === song.id ? "Selected" : "Play"}
          </button>
        </div>
      ))}
    </div>
  );
}