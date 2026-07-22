import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

export const signup = async (userData) => {
  try {
    const { data } = await API.post("/auth/signup", userData);
    return data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Something went wrong",
      }
    );
  }
};

export const login = async (userData) => {
  try {
    const { data } = await API.post("/auth/login", userData);
    return data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Something went wrong",
      }
    );
  }
};

export const getCurrentUser = async () => {
  const { data } = await API.get("/auth/me");
  return data;
};

export const logout = async () => {
  const { data } = await API.post("/auth/logout");
  return data;
};