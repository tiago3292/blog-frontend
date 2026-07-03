import { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // Componente de navegação do React Router
// É uma tag que renderiza novos componentes
// sem recarregar a página, ao contrário do <a>.
import { getPosts, createPost, deletePost, updatePost } from "../services/postService";
import { getUsers } from "../services/userService";

function PostListPage() {
  const [posts, setPosts] = useState([]);
  // const [posts, setPosts]: Destructuring: Forma curta de pegar vários
  // valores de uma lista ao mesmo tempo
  // use: Hook (função especial do React que adiciona funcionalidades a um componente)
  // useState retorna dois itens: O primeiro é o valor, o segundo é uma função que
  // atualiza esse valor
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
    // useEffect: Hook que serve para executar código que tem efeitos colaterais
    // (O colateral aqui significa qualquer coisa que acontece fora
    // do componente em si, como uma requisição HTTP.)

    // O primeiro argumento é um arrow function com o código a ser executado.

    // O segundo argumento é a lista de dependências que diz ao React quando
    // re-executar esse efeito. Como aqui ela está vazia, o efeito será aplicado
    // apenas uma vez, quando aparecer na tela pela primeira vez.

    Promise.all([getPosts(), getUsers()])
    // Promise: Objeto que representa uma operação assíncrona que ainda não terminou.
    // "Você ainda não tem o resultado agora, mas tem uma promessa de que ele vai chegar"
    // .all: Apenas entrega o resultado quando TODOS os itens forem finalizados.

      .then(([postsResponse, usersResponse]) => {
        // .then: "quando a Promise resolver com sucesso, execute isso".

        setPosts(postsResponse.data);
        // response é a resposta do axios, .data é o corpo dessa resposta

        setAuthors(usersResponse.data.filter((user) => user.is_author));
        // .filter(): Filtra a array e refaz ela com todos os itens
        // que passam numa condição (nesse caso, refaz a array com todos
        // os itens que user.is_author são true)
        setLoading(false);
      })
      .catch(() => {
        // .catch: "se algo der errado, execute isso"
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
        // .map(): percorre cada item e retorna um novo array
        <div key={post.id}>
          {/* key={}: O React precisa de uma key única em cada item
          de uma lista para saber qual elemento atualizar quando
          os dados mudarem.
          Sempre use um id único aqui, nunca o índice do array */}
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