

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import StatementInput from "./pages/StatementInput";
import AnalysisResults from "./pages/AnalysisResults";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/input" element={<StatementInput />} />
        <Route path="/results" element={<AnalysisResults />} />
      </Routes>
    </BrowserRouter>
  );
}
