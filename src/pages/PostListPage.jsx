import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPosts, createPost, deletePost, updatePost } from "../services/postService";
import { getUsers } from "../services/userService";

function PostListPage() {
  const [posts, setPosts] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [authorId, setAuthorId] = useState("");
  const [formError, setFormError] = useState(null);

  const [editingPostId, setEditingPostId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingContent, setEditingContent] = useState("");

  useEffect(() => {
    Promise.all([getPosts(), getUsers()])
      .then(([postsResponse, usersResponse]) => {
        setPosts(postsResponse.data);
        setAuthors(usersResponse.data.filter((user) => user.is_author));
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar os dados.");
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);

    const postData = { title, content };

    createPost(postData, authorId)
      .then((response) => {
        setPosts([...posts, response.data]);
        setTitle("");
        setContent("");
        setAuthorId("");
      })
      .catch(() => {
        setFormError("Erro ao criar post. Verifique os dados e tente novamente.");
      });
  };

  const handleDelete = (id, authorId) => {
    deletePost(id, authorId)
      .then(() => {
        setPosts(posts.filter((post) => post.id !== id));
      })
      .catch(() => {
        setFormError("Erro ao deletar post.");
      });
  };

  const handleEditStart = (post) => {
    setEditingPostId(post.id);
    setEditingTitle(post.title);
    setEditingContent(post.content);
  };

  const handleEditCancel = () => {
    setEditingPostId(null);
    setEditingTitle("");
    setEditingContent("");
  };

  const handleEditSubmit = (postId, postAuthorId) => {
    updatePost(postId, { title: editingTitle, content: editingContent }, postAuthorId)
      .then((response) => {
        setPosts(
          posts.map((post) =>
            post.id === postId ? response.data : post
          )
        );
        setEditingPostId(null);
        setEditingTitle("");
        setEditingContent("");
      })
      .catch(() => {
        setFormError("Erro ao editar post.");
      });
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <nav>
        <Link to="/users">Ver usuários</Link>
      </nav>
      <h1>Posts</h1>
      {posts.map((post) => (
        <div key={post.id}>
          {editingPostId === post.id ? (
            <div>
              <input
                type="text"
                value={editingTitle}
                onChange={(e) => setEditingTitle(e.target.value)}
              />
              <textarea
                value={editingContent}
                onChange={(e) => setEditingContent(e.target.value)}
              />
              <button onClick={() => handleEditSubmit(post.id, post.author_id)}>
                Salvar
              </button>
              <button onClick={handleEditCancel}>Cancelar</button>
            </div>
          ) : (
            <div>
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              <p>{post.content}</p>
              <button onClick={() => handleEditStart(post)}>Editar</button>
              <button onClick={() => handleDelete(post.id, post.author_id)}>
                Deletar
              </button>
            </div>
          )}
        </div>
      ))}

      <h2>Criar novo post</h2>
      {formError && <p>{formError}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Título</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label>Conteúdo</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div>
          <label>Autor</label>
          <select
            value={authorId}
            onChange={(e) => setAuthorId(e.target.value)}
          >
            <option value="">Selecione um autor</option>
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.username}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Criar post</button>
      </form>
    </div>
  );
}

export default PostListPage;