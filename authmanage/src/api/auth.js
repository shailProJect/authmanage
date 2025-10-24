import axios from "axios";

const API_URL = "http://localhost:8686/api/auth";

export const login = async (username, password) => {
  const res = await axios.post("http://localhost:8686/api/auth/login", { username, password }, { withCredentials: true });
  // res.data contains only role
  localStorage.setItem("role", res.data.role); // still store role for frontend routing
  return res.data;
};

export const register = async (username, password, role) => {
  const res = await axios.post(`${API_URL}/register?role=${role}`, { username, password });
  return res.data;
};
