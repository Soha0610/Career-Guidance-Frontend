import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const getCareers = () => {
  return axios.get(`${BASE_URL}/careers`);
};

export const addSession = (data) => {
  return axios.post(`${BASE_URL}/sessions`, data);
};

export const getSessions = () => {
  return axios.get(`${BASE_URL}/sessions`);
};

// FIX: Added missing getUsers API call used by UserController
export const addUser = (data) => {
  return axios.post(`${BASE_URL}/users`, data);
};

export const getUsers = () => {
  return axios.get(`${BASE_URL}/users`);
};
