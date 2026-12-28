
import axios from "axios";

const API_URL = "http://localhost:3000/api/coding";

export const getCodingQuestions = async (filters = {}) => {
  const response = await axios.get(`${API_URL}/questions`, {
    params: filters,
    withCredentials: true,
  });

  return response.data;
};

export const getCodingQuestionById = async (id) => {
  const response = await axios.get(`${API_URL}/questions/${id}`, {
    withCredentials: true,
  });

  return response.data;
};
