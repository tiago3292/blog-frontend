import api from "./api";

export const getPosts = () => {
    return api.get("/posts/");
};

export const getPostById = (id) => {
    return api.get(`/posts/${id}`);
};

export const createPost = (postData, authorId) => {
    return api.post("/posts/", postData, {
        params: { author_id: authorId},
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