import Home from "./components/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import { UserProvider } from "./context/UserContext";
import Verify from "./components/Verify";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element=<Home /> />
          <Route path="/login" element=<Login /> />
          <Route path="/register" element=<Register /> />
          <Route path="/verify" element=<Verify /> />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
