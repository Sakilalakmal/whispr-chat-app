import { Platform } from "react-native";

export const API_URL =
  Platform.OS === "android" ? "http://10.25.65.250:3000" : "http://localhost:3000";
