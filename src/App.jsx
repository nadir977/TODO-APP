import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { TodoProvider } from "./context/TodoContext";

const App = () => {
  return (
    <TodoProvider>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </TodoProvider>
  );
};

export default App;
