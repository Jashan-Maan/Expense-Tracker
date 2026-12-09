import { Route, Routes } from "react-router-dom";
import Home from "./pages/home";
import ExpenseForm from "./pages/ExpenseForm";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/expense-form" element={<ExpenseForm />} />
    </Routes>
  );
};

export default App;
