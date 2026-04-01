import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Comedy from "./pages/Comedy";
import Horror from "./pages/Horror";
import Thriller from "./pages/Thriller";
import Comics from "./pages/Comics";
import BookDetailsPage from "./pages/BookDetailsPage";
import ReadOnline from "./pages/ReadOnline";
import Chat from "./pages/Chat";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/home" element={<Home />} />
        <Route path="/comedy" element={<Comedy />} />
        <Route path="/horror" element={<Horror />} />
        <Route path="/thriller" element={<Thriller />} />
        <Route path="/comics" element={<Comics />} />

        <Route path="/book/:id" element={<BookDetailsPage />} />
        <Route path="/read" element={<ReadOnline />} />
        <Route path="/chat" element={<Chat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
