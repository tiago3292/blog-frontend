import api from "./api";

export const getComments = () => {
    return api.get("/comments/");
};

export const getCommentsByPost = (postId) => {
    return api.get(`/comments/post/${postId}`);
};

export const createComment = (commentData, userId) => {
    return api.post("/comments", commentData, {
        params: { user_id: userId }, // Trailing comma
    });
};

export const updateComment = (id, commentData, userId) => {
    return api.put(`/comments/${id}`, commentData, {
        params: { user_id: userId },
    });
};

export const deleteComment = (id, userId) => {
    return api.delete(`/comments/${id}`, {
        params: {user_id: userId},
    });
};