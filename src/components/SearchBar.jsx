export default function Chercher(props) {
    
  function rechercher(x) {
    props.setchercher(x);

    const musicChercher = props.allSongs.filter((e) =>
      e.title.toLowerCase().includes(x.toLowerCase())
    );
    if (musicChercher.length==0){
        props.setnmb(false);
    }else{
        props.setnmb(true);
    }
    
    props.setsong(musicChercher);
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
    <br/>
<hr />
    </>
  );
}
