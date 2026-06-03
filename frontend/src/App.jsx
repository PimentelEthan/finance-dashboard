import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";
import Transactions from "./pages/transactions";
import Budgets from "./pages/budgets";
import "./styles/global.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        <nav style={{ padding: "20px", borderBottom: "1px solid #ddd" }}>
          <Link to="/dashboard" style={{ marginRight: "15px" }}>
            Dashboard
          </Link>

          <Link to="/transactions" style={{ marginRight: "15px" }}>
            Transactions
          </Link>

          <Link to="/budgets" style={{ marginRight: "15px" }}>
            Budgets
          </Link>

          <Link to="/login" style={{ marginRight: "15px" }}>
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/budgets" element={<Budgets />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;