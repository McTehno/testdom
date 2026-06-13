import { useParams } from "react-router-dom";
import Aktivnost from "../types";
import { Link } from "react-router-dom";

export default function Details(props: {aktivnosti: Aktivnost[]} ){
    const { id } = useParams<{id: string}>();
    const aktivnost = props.aktivnosti.find((a) => a.id === id)

    if(!aktivnost) {
        return (
            <Link to = "/"><button>Nazaj</button></Link>
        )
    }
    return (
        <div>
            <h1>Podrobnosti Aktivnosti</h1>
            <p>Tip: {aktivnost.tip}</p>
            <p>Datum: {aktivnost.datum}</p>
            <p>Komentar: {aktivnost.komentar}</p>
            <Link to = "/">Domov</Link>
        </div>
    )
}