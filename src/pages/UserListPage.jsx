import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getUsers, createUser, deleteUser } from "../services/userService";

function UserListPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthor, setIsAuthor] = useState(false);
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    getUsers()
      .then((response) => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar os usuários.");
        setLoading(false);
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError(null);

    const userData = { username, email, password, is_author: isAuthor };

    createUser(userData)
      .then((response) => {
        setUsers([...users, response.data]);
        setUsername("");
        setEmail("");
        setPassword("");
        setIsAuthor(false);
      })
      .catch(() => {
        setFormError("Erro ao criar usuário. Verifique os dados e tente novamente.");
      });
  };

  const handleDelete = (id) => {
    deleteUser(id)
      .then(() => {
        setUsers(users.filter((user) => user.id !== id));
      })
      .catch(() => {
        setError("Erro ao deletar usuário.");
      });
  };

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <Link to="/">← Voltar</Link>
      <h1>Usuários</h1>
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.username}</h2>
          <p>{user.email}</p>
          <p>{user.is_author ? "Autor" : "Leitor"}</p>
          <button onClick={() => handleDelete(user.id)}>Deletar</button>
        </div>
      ))}

      <h2>Criar novo usuário</h2>
      {formError && <p>{formError}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Senha</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="autor">É autor?</label>
          <input
            type="checkbox"
            checked={isAuthor}
            onChange={(e) => setIsAuthor(e.target.checked)}
          />
        </div>
        <button type="submit">Criar usuário</button>
      </form>
    </div>
  );
}

export default UserListPage;