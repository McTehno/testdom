import { useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./components/homePage";
import Aktivnost from "./types";
import AddActivity from "./components/addActivity";
import Details from "./components/details";


function App() {
    const [aktivnosti, setAktivnosti] = useState<Aktivnost[]>([
    {id: '0', tip: "Tek", datum: "2026-01-01", komentar: "nocem teci danes"},
    {id: '1', tip: "Plavanje", datum: "2026-01-02", komentar: "nocem plavati danes"},
  ])

  function dodajAktivnost(nova: Aktivnost) {
    setAktivnosti((prev) => [...prev, nova])
  }  

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path = "/" element = {<HomePage seznam={aktivnosti}/>}></Route>
          <Route path="/dodaj" element = {<AddActivity dodaj={dodajAktivnost}/>}></Route>
          <Route path="/podrobnosti/:id" element = {<Details aktivnosti={aktivnosti}/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
