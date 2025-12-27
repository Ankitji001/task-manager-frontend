import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

/**
 * Register a new user
 */
export const registerUser = async (userData) => {
  const response = await axios.post(
    `${API_BASE_URL}/auth/register`,
    userData
  );
  return response.data;
};

/**
 * Login user and get JWT token
 */
export const loginUser = async (userData) => {
  const response = await axios.post(
    `${API_BASE_URL}/auth/login`,
    userData
  );
  return response.data;
};
