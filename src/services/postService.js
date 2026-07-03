import api from "./api";

export const getPosts = () => {
    return api.get("/posts/");
};

export const getPostById = (id) => {
    return api.get(`/posts/${id}`);
};

export const createPost = (postData, authorId) => {
    // author_id não está no schema PostCreate do post.py,
    // então o FastAPI o espera como query parameter.
    return api.post("/posts/", postData, {
        // Axios aceita até 3 argumentos no .post(): URL,
        // corpo a requisição e objeto de configurações.
        // Aqui, postData vai como corpo
        params: { author_id: authorId},
        // params é a configuração do axios para query parameters.
        // Ele pegerá esse objeto que transformará em ?author_id=1 na URL
        // ou seja, POST http://127.0.0.1:8000/posts/?author_id=1, que é
        // o que def create_post(post: PostCreate, author_id: int, ...) espera
    });
};

export const updatePost = (id, postData, authorId) => {
    return api.put(`/posts/${id}`, postData, {
        params: { author_id: authorId},
    });
};

export const deletePost = (id, authorId) => {
    return api.delete(`/posts/${id}`, {
        params: {author_id: authorId},
    });
};