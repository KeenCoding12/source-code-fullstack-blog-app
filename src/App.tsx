import { Routes, Route } from "react-router";
import Layout from "./components/layout";
import Home from "./pages/home";
import CreatePost from "./pages/create-post";
import PostPage from "./pages/post-page";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="create-post" element={<CreatePost />} />
        <Route path=":id" element={<PostPage />} />
      </Route>
    </Routes>
  );
}
