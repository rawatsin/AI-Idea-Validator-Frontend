import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

export const createIdea = async (ideaData) => {
  try {
    const { data } = await API.post("/ideas", ideaData);
    return data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Something went wrong",
      }
    );
  }
};

export const getIdeas = async () => {
  try {
    const { data } = await API.get("/ideas");
    return data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Something went wrong",
      }
    );
  }
};

export const getIdeaById = async (id) => {
  try {
    const { data } = await API.get(`/ideas/${id}`);
    return data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Something went wrong",
      }
    );
  }
};

export const analyzeIdea = async (ideaData) => {
  try {
    const response = await API.post("/ideas/analyze", ideaData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to analyze idea.",
      }
    );
  }
};