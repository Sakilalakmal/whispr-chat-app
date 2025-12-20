import { API_URL } from "@/constants/server";
import axios from "axios";

export const login = async (
  email: string,
  password: string
): Promise<{ token: string }> => {
  try {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error; // Re-throw to let caller handle the error
  }
};

export const register = async (
  email: string,
  password: string,
  name: string,
  avatar?: string
): Promise<{ token: string }> => {
  try {
    const response = await axios.post(`${API_URL}/auth/register`, {
      email,
      password,
      name,
      avatar,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error; // Re-throw to let caller handle the error
  }
};
