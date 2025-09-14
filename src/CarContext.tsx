import React, { createContext, useContext, useState } from "react";
import { Car } from "./types/Car";
import { carsData } from "./CarData";

interface CarContextType {
  cars: Car[];
}

const CarContext = createContext<CarContextType | undefined>(undefined);

export const CarProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cars] = useState<Car[]>(carsData);

  const value = { cars };

  return <CarContext.Provider value={value}>{children}</CarContext.Provider>;
};

export const useCars = () => {
  const context = useContext(CarContext);
  if (context === undefined) {
    throw new Error("useCars debe ser usado dentro de un CarProvider");
  }
  return context;
};
