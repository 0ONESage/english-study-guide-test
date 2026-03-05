import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Story from "./pages/Story";
import Compare from "./pages/Compare";
import Timeline from "./pages/Timeline";
import Glossary from "./pages/Glossary";
import EssayPrep from "./pages/EssayPrep";
import Annotation from "./pages/Annotation";
import NetworkMap from "./pages/NetworkMap";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/story/:id" element={<Story />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/essay-prep" element={<EssayPrep />} />
        <Route path="/annotation" element={<Annotation />} />
        <Route path="/network" element={<NetworkMap />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/glossary" element={<Glossary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
