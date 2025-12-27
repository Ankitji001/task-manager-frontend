import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

/**
 * Get all tasks of logged-in user
 */
export const getTasks = async (token) => {
  const response = await axios.get(
    `${API_BASE_URL}/tasks`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

/**
 * Create a new task
 */
export const createTask = async (title, token) => {
  const response = await axios.post(
    `${API_BASE_URL}/tasks`,
    { title },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};
