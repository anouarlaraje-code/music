import Card from "./MusicCard"
export default function List(props){
    return (<>
    {props.musics.map(music=><Card song={music} setcurrent={props.setcurrent} current={props.current}/>)}
    
    
    </>)
}