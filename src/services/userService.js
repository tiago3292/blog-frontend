import api from "./api";

export const getUsers = () => { // Função "arrow function"
    return api.get("/users");
    // Faz uma requisição GET para http://127.0.0.1:8000/users/
};

export const getUserById = (id) => { // Arrow function que recebe o parâmetro "id"
    return api.get(`/users/${id}`); // Template string (``). ${id} injeta o valor
    // da variável dentro da string
};

export const createUser = (userData) => { // Objeto JS com dados do usuário
    return api.post("/users/", userData); // Requisição POST enviando userData
    // como corpo da requisição. FastAPI vai receber e validar com o UserCreate
};

export const deleteUser = (id) => {
    return api.delete(`/users/${id}`); // Faz requisição DELETE para a rota
    // @router.delete("/{user_id}") do user.py
};