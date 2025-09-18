import axios from "axios";
const API_URL = "https://68cc8d5b716562cf5077c40f.mockapi.io/users/Usuario";

// GET
export const getUsersAxios = () => axios.get(API_URL);

// POST
export const createUserAxios = (user) => axios.post(API_URL, user);

// PUT
export const updateUserAxios = (id, user) =>
  axios.put(`${API_URL}/${id}`, user);

// PATCH
export const patchUserAxios = (id, partialData) =>
  axios.patch(`${API_URL}/${id}`, partialData);

// DELETE
export const deleteUserAxios = (id) => axios.delete(`${API_URL}/${id}`);
