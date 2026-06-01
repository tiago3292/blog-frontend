import { Routes, Route } from "react-router-dom";
import PostListPage from "./pages/PostListPage";
import PostDetailPage from "./pages/PostDetailPage";
import UserListPage from "./pages/UserListPage";

function App () {
  return (
    <Routes>
      <Route path="/" element={<PostListPage />} />
      <Route path="/posts/:id" element={<PostDetailPage />} />
      <Route path="/users" element={<UserListPage />} />
    </Routes>
  );
}

export default App;