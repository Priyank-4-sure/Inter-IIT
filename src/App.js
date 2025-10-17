import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import ArticlesPage from "./pages/ArticlesPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import PostPage from './pages/PostPage';

function NotFound() {
  return <div style={{ color: "#ffd700", padding: 40, textAlign: "center" }}>404: Page Not Found</div>;
}

function App() {
  return (
    <BrowserRouter>
      <Header />
      <div style={{
        minHeight: '100vh',
        background: '#191919',
        color: '#f7f7f7',
        paddingBottom: 40
      }}>
        <Routes>
          <Route path="/" element={<ArticlesPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/post/:articleId" element={<PostPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
