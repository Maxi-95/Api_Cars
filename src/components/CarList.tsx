import React from "react";
import { useCars } from "../CarContext";
import { Car } from "../types/Car";
import s from "./CarList.module.css";

// Componente para mostrar un solo auto (la tarjeta)
const CarCard: React.FC<{ car: Car }> = ({ car }) => {
  return (
    <div className={s.card}>
      <h3 className={s.h3}>
        {car.make} {car.model}
      </h3>
      {car.image && (
        <div className={s.imagenDiv}>
          <img
            src={car.image}
            alt={`${car.make} ${car.model}`}
            className={s.carImage}
          />
        </div>
      )}
      {/* <p>Año: {car.year}</p> */}
    </div>
  );
};

// Componente principal que lista los autos
const CarList: React.FC = () => {
  const { cars } = useCars();

  if (cars.length === 0) {
    return <p>No se encontraron autos.</p>;
  }

  return (
    <div className="car-list-container">
      <h1>Autos disponibles</h1>
      <div className="car-cards-grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
};

export default CarList;
