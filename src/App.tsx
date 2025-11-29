import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import AnalyzeArea from "./components/AnalyzeArea";
import AnalyzeAreaResult from "./components/analyze-area-result/AnalyzeAreaResult";
import ChatbotWidget from "./components/ChatbotWidget";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/analyze-area" element={<AnalyzeArea />} />
        <Route path="/analyze-area/result" element={<AnalyzeAreaResult />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <ChatbotWidget />
      <Footer />
    </>
  );
}

export default App;
