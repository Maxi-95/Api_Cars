// src/api/carService.ts

import axios from "axios";
import { Car } from "../types/Car";

const API_URL = "https://cars-api.com/api/cars"; // Nueva URL de la API sin clave

export const getCars = async (): Promise<Car[]> => {
  try {
    const response = await axios.get<Car[]>(API_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching cars:", error);
    return [];
  }
};
