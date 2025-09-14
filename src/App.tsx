import React from "react";
import "./App.css"; // O tu archivo de estilos principal
import CarList from "./components/CarList"; // Importa el componente CarList

const App: React.FC = () => {
  return (
    <div className="App">
      {/* Puedes agregar un encabezado u otros elementos aquí */}
      <header className="App-header">
        <h1>Mi Aplicación de Autos</h1>
      </header>

      {/* Renderiza el componente CarList en el cuerpo principal */}
      <main>
        <CarList />
      </main>
    </div>
  );
};

export default App;
