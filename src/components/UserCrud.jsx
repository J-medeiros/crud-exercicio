import React, { useEffect, useState } from "react";
import {
  getUsersFetch,
  createUserFetch,
  updateUserFetch,
  patchUserFetch,
  deleteUserFetch,
} from "../services/apiFetch.jsx";

import {
  getUsersAxios,
  createUserAxios,
  updateUserAxios,
  patchUserAxios,
  deleteUserAxios,
} from "../services/apiAxios.jsx";

export default function UserCrud() {
  const [users, setUsers] = useState([]);
  const [newName, setNewName] = useState("");

  useEffect(() => {
    loadUsersFetch();
  }, []);

  // ===== FETCH =====
  async function loadUsersFetch() {
    const data = await getUsersFetch();
    setUsers(data);
  }

  async function addUserFetch() {
    if (!newName) return;
    await createUserFetch({ name: newName });
    setNewName("");
    loadUsersFetch();
  }

  async function updateUser(id) {
    await updateUserFetch(id, { name: "Nome atualizado (Fetch)" });
    loadUsersFetch();
  }

  async function patchUser(id) {
    await patchUserFetch(id, { name: "Nome parcial (Fetch)" });
    loadUsersFetch();
  }

  async function deleteUser(id) {
    await deleteUserFetch(id);
    loadUsersFetch();
  }

  // ===== AXIOS =====
  async function loadUsersAxios() {
    const res = await getUsersAxios();
    setUsers(res.data);
  }

  async function addUserAxios() {
    if (!newName) return;
    await createUserAxios({ name: newName });
    setNewName("");
    loadUsersAxios();
  }

  async function updateUserAxiosBtn(id) {
    await updateUserAxios(id, { name: "Nome atualizado (Axios)" });
    loadUsersAxios();
  }

  async function patchUserAxiosBtn(id) {
    await patchUserAxios(id, { name: "Nome parcial (Axios)" });
    loadUsersAxios();
  }

  async function deleteUserAxiosBtn(id) {
    await deleteUserAxios(id);
    loadUsersAxios();
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-yellow-500 mb-6">
        CRUD com Beeceptor
      </h2>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Novo usuário"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />
        <button
          onClick={addUserFetch}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
        >
          Adicionar (Fetch)
        </button>
        <button
          onClick={addUserAxios}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Adicionar (Axios)
        </button>
      </div>

      <h3 className="text-2xl font-semibold mb-4">Usuários:</h3>
      <ul className="space-y-4">
        {users.map((u) => (
          <li
            key={u.id}
            className="border border-gray-200 rounded p-4 shadow-sm"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-lg">{u.name}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {/* Fetch buttons */}
              <button
                onClick={() => updateUser(u.id)}
                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition text-sm"
              >
                PUT Fetch
              </button>
              <button
                onClick={() => patchUser(u.id)}
                className="bg-green-300 text-white px-3 py-1 rounded hover:bg-green-400 transition text-sm"
              >
                PATCH Fetch
              </button>
              <button
                onClick={() => deleteUser(u.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
              >
                DELETE Fetch
              </button>

              {/* Axios buttons */}
              <button
                onClick={() => updateUserAxiosBtn(u.id)}
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm"
              >
                PUT Axios
              </button>
              <button
                onClick={() => patchUserAxiosBtn(u.id)}
                className="bg-blue-300 text-white px-3 py-1 rounded hover:bg-blue-400 transition text-sm"
              >
                PATCH Axios
              </button>
              <button
                onClick={() => deleteUserAxiosBtn(u.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition text-sm"
              >
                DELETE Axios
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-2">
        <button
          onClick={loadUsersFetch}
          className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 transition"
        >
          Recarregar (Fetch)
        </button>
        <button
          onClick={loadUsersAxios}
          className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 transition"
        >
          Recarregar (Axios)
        </button>
      </div>
    </div>
  );
}
