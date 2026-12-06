export default function Play(props){
    return (<div>
    <h1>{props.current!=null && props.current.title}</h1>
    {props.current && (<audio controls autoPlay key={props.current.id} src={`${props.BASE}/tracks/${props.current.id}/stream?${props.qs}`} alt="erreur"  />)}
    <br />
    <hr />
    <hr />
    </div>)
}