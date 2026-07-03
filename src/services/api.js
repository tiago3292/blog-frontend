import axios from "axios";

const api = axios.create({ // Cria uma instância customizada do axios
    baseURL: "http://127.0.0.1:8000"
    // Toda fez que uma requisição for feita, axios colocará esse
    // endereço na frente automaticamente.
    // Ex: se pedir /users, ele chama http://127.0.0.1:8000/users
});

export default api;
// Torna o objeto disponível para outros arquivos
