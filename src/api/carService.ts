import axios from "axios";
import { Car } from "../types/Car";

const API_KEY = process.env.REACT_APP_API_KEY; // Guarda tu clave de API en un archivo .env
const API_URL = "https://api.api-ninjas.com/v1/cars";

export const getCars = async (make: string, limit: number): Promise<Car[]> => {
  if (!API_KEY) {
    throw new Error(
      "API Key not found. Please set REACT_APP_API_KEY in your .env file."
    );
  }

  try {
    const response = await axios.get<Car[]>(API_URL, {
      params: {
        make,
        limit,
      },
      headers: {
        "X-Api-Key": API_KEY,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching cars:", error);
    return [];
  }
};
