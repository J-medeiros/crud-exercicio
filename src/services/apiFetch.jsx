const API_URL = "https://68cc8d5b716562cf5077c40f.mockapi.io/users/Usuario";

// GET
export async function getUsersFetch() {
  const res = await fetch(API_URL);
  return res.json();
}

// POST
export async function createUserFetch(user) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.json();
}

// PUT
export async function updateUserFetch(id, user) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.json();
}

// PATCH
export async function patchUserFetch(id, partialData) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(partialData),
  });
  return res.json();
}

// DELETE
export async function deleteUserFetch(id) {
  return fetch(`${API_URL}/${id}`, { method: "DELETE" });
}
