import Aktivnost from "../types"
import { Link } from "react-router-dom";

interface homePageProps {
    seznam: Aktivnost[]
}

export default function HomePage(props: homePageProps) {
    return (
        <div>
            <h1>Seznam aktivnosti</h1>

            <h2>Dodaj novo aktivnost: </h2>
            <Link to="/dodaj">
                <button>
                    Dodaj
                </button>
            </Link>

            <ul>
                {props.seznam.map((akt) =>
                    <li key = {akt.id}>
                        <p>Tip: {akt.tip}</p>
                        <p>Datum: {akt.datum}</p>
                        <Link to = {`/podrobnosti/${akt.id}`}>Podrobneje</Link>
                    </li> 
                )}
            </ul>
        </div>
    )
}