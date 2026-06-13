import Aktivnost from "../types"
import { useState } from "react";
import React from "react"
import { useNavigate } from "react-router-dom";

interface AddActivityProps {
    dodaj: (nova: Aktivnost) => void;
}

const TIPI = ["Tek", "Plavanje", "Hoja", "Kolesarjenje", "Fitnes"];

export default function AddActivity(props: AddActivityProps) {
    const navigate = useNavigate();

    const [tip, setTip] = useState("Tek");
    const [datum, setDatum] = useState("2026-06-06");
    const [komentar, setKomentar] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        var id = Date.now().toString();
        props.dodaj({ id, tip, datum, komentar })
        alert("Aktivnost dodana!")
        navigate("/");
    }

    return (
        <div>
            <h1>Dodaj aktivnost</h1>
            <form onSubmit={handleSubmit}>
                <div>Tip sporta:</div>
                <select name="tip" id="tip" value={tip} onChange={(e) => setTip(e.target.value)}>
                    {TIPI.map((tipOption) =>
                    (
                        <option value={tipOption} key={tipOption}>
                            {tipOption}
                        </option>
                    )
                    )}
                </select>

                <div>Datum:</div>
                <input
                    type="date"
                    name="date"
                    id="date"
                    value={datum}
                    onChange={(e) => setDatum(e.target.value)}
                    required
                />

                <div>Komentar:</div>
                <input
                    type="text"
                    name="komentar"
                    id="komentar"
                    value={komentar}
                    onChange={(e) => setKomentar(e.target.value)}
                />
                <br /><br />
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button type="submit">Dodaj</button>
                    <button type="button" onClick={() => navigate("/")}>Prekliči</button>
                </div>
            </form>
        </div>
    )
}