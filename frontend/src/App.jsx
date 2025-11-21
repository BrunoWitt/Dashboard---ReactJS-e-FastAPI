import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/login/Login.jsx";
import Home from "./pages/home/Home.jsx";
import PrivateRoute from "./PrivateRoute.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/home" element={<PrivateRoute> <Home /> </PrivateRoute>} />
    </Routes>
  );
}

export default App;
