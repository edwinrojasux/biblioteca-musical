import React, { Component } from "react";
import "./App.css";
import Header from "./components/Header";
import Song from "./components/Song";

class App extends Component {
  componentDidMount() {
    console.log("La Biblioteca Musical se ha cargado correctamente.");
  }

  render() {
    return (
      <div className="app">
        <Header />

        <main>
          <section className="song-list">
            <Song
              title="Luz de Medianoche"
              artist="Aurora Norte"
              album="Horizontes"
              duration="3:42"
            />

            <Song
              title="Ciudad de Cristal"
              artist="Neón Azul"
              album="Noches Eléctricas"
              duration="4:15"
            />

            <Song
              title="Último Viaje"
              artist="Ruta Solar"
              album="Kilómetros"
              duration="3:58"
            />
          </section>
        </main>
      </div>
    );
  }
}

export default App;