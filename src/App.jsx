import { Routes, Route } from "react-router-dom";
import PostListPage from "./pages/PostListPage";
import PostDetailPage from "./pages/PostDetailPage";
import UserListPage from "./pages/UserListPage";

function App () {
  return (
    <Routes> {/* Tudo dentro de Routes são definições de rotas.
      O React Router vai olhar a URL atual e renderizar o primeiro Route que bater */}
      <Route path="/" element={<PostListPage />} /> {/* Quando o usuário acessar a URL
        do "path", o componente dentro do "element={}" será renderizado. */}
      <Route path="/posts/:id" element={<PostDetailPage />} /> {/* :id -> parâmentro dinâmico */}
      <Route path="/users" element={<UserListPage />} />
    </Routes>
  );
}

export default App;