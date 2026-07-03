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
  // Controlled components: o React controla o valor de cada input.
  // O valor exibido no campo é sempre o que está no estado
  // e quando o usuário digita, o estado atualiza.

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
    e.preventDefault(); // Cancela o comportamento padrão do HTML
    // de recarregar a página inteira após um formulário ser submetido.
    setFormError(null);

    const userData = { username, email, password, is_author: isAuthor };
    // O objeto que a API espera. "username", "email" e "password" possuem
    // o índice idêntico ao valor, então podem ser omitidos.

    createUser(userData)
      .then((response) => {
        setUsers([...users, response.data]);
        // ...users: Spread operator. "Pegue todos os itens do users
        // e coloque nessa nova array".
        // , response.data: Todos os itens do users + este item recém criado

        // Limpa os campos após o submit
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
          {/* onClick: Evento de clique. Executa o que está dentro do {} */}
          {/* OBS: Foi usado "() => handleDelete(user.id)" ao invés de
            "handleDelete(user.id)". Sem o "() =>", o React executaria essa
            função durante a renderização, não ao clicar.  */}
        </div>
      ))}

      <h2>Criar novo usuário</h2>
      {formError && <p>{formError}</p>}
      <form onSubmit={handleSubmit}>
        {/* onSubmit: Evento disparado quando formulário é submetido */}
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            /* onChange: Evento que dispara sempre que o usuário digita algo */
            /* e.taget.value: Valor atual do input naquele momento */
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