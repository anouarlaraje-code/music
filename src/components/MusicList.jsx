import Card from "./MusicCard"
export default function List({ musics, setcurrent, current }) {
  return <div className="music-grid">
      {musics.map(s => <Card song={s} current={current} setcurrent={setcurrent}/>)}
    </div>
  ;
}