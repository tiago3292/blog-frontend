import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
// useParams: Hook que lê parâmetros dinâmicos da URL atual (ex: path="/posts/:postId")
import { getPostById } from "../services/postService";
import { getCommentsByPost,
  createComment,
  deleteComment,
  updateComment } from "../services/commentService";
import { getUsers } from "../services/userService";

function PostDetailPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  // O estado inicial é null ao invés de [] porque é esperado um objeto único

  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [content, setContent] = useState("");
  const [userId, setUserId] = useState("");
  const [formError, setFormError] = useState(null);

  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState("");

  useEffect(() => {
    Promise.all([getPostById(id), getCommentsByPost(id), getUsers()])
      .then(([postResponse, commentsResponse, usersResponse]) => {
        setPost(postResponse.data);
        setComments(commentsResponse.data);
        setUsers(usersResponse.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar o post.");
        setLoading(false);
      });
  }, [id]); // "reexecute esse efeito sempre que o id mudar"

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);

    const commentData = {
      content,
      post_id: parseInt(id),
    };

    createComment(commentData, userId)
      .then((response) => {
        setComments([...comments, response.data]);
        setContent("");
        setUserId("");
      })
      .catch(() => {
        setFormError("Erro ao criar comentário. Verifique os dados e tente novamente.");
      });
  };

  const handleDeleteComment = (commentId, commentUserId) => {
    deleteComment(commentId, commentUserId)
      .then(() => {
        setComments(comments.filter((comment) => comment.id !== commentId));
      })
      .catch(() => {
        setFormError("Erro ao deletar comentário.");
      });
  };

  const handleEditStart = (comment) => {
    setEditingCommentId(comment.id);
    setEditingContent(comment.content);
  };

  const handleEditCancel = () => {
    setEditingCommentId(null);
    setEditingContent("");
  };

  const handleEditSubmit = (commentId, commentUserId) => {
    updateComment(commentId, { content: editingContent }, commentUserId)
      .then((response) => {
        setComments(
          comments.map((comment) =>
            comment.id === commentId ? response.data : comment
          )
        );
        setEditingCommentId(null);
        setEditingContent("");
      })
      .catch(() => {
        setFormError("Erro ao editar comentário.");
      });
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <Link to="/">← Voltar</Link>

      <h1>{post.title}</h1>
      <p>{post.content}</p>

      <h2>Comentários</h2>
      {comments.length === 0 ? (
        <p>Nenhum comentário ainda.</p>
      ) : (
        comments.map((comment) => (
          <div key={comment.id}>
            {editingCommentId === comment.id ? (
              <div>
                <textarea
                  value={editingContent}
                  onChange={(e) => setEditingContent(e.target.value)}
                />
                <button onClick={() => handleEditSubmit(comment.id, comment.user_id)}>
                  Salvar
                </button>
                <button onClick={handleEditCancel}>Cancelar</button>
              </div>
            ) : (
              <div>
                <p>{comment.content}</p>
                <button onClick={() => handleEditStart(comment)}>Editar</button>
                <button onClick={() => handleDeleteComment(comment.id, comment.user_id)}>
                  Deletar
                </button>
              </div>
            )}
          </div>
        ))
      )}

      <h2>Deixar um comentário</h2>
      {formError && <p>{formError}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Usuário</label>
          <select
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          >
            <option value="">Selecione um usuário</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.username}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Comentário</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <button type="submit">Comentar</button>
      </form>
    </div>
  );
}

export default PostDetailPage;