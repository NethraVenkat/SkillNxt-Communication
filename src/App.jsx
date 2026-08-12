import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PatternBackground from "./components/PatternBackground";
import Header from "./components/Header";
import Home from "./pages/Home";
import GradePage from "./pages/GradePage";
import ModulePage from "./pages/ModulePage";
import NotFound from "./pages/NotFound";

export default function App() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen">
      <PatternBackground />
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/grade/:gradeNumber" element={<GradePage />} />
          <Route
            path="/grade/:gradeNumber/module/:moduleIndex"
            element={<ModulePage />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
