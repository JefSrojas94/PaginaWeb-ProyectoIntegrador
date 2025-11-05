import Footer from "./components/footer";
import NavBar from "./components/navbar";
import { Route, Routes } from "react-router-dom";
import Inicio from "./components/pages/inicio";
import Objetivos from "./components/pages/objetivos";
import Problematica from "./components/pages/problematica";
import Mockups from "./components/pages/mockups";
import MetodoDecision from "./components/pages/metDecision";
function App() {
  return (
    <>
      <div name="navBar">
        <NavBar />
      </div>

      {/* <div name="main">
        <Layaut />
      </div> */}

      <Routes>
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/objetivos" element={<Objetivos />} />
        <Route path="/problematica" element={<Problematica />} />
        <Route path="/mockups" element={<Mockups/>} />
        <Route path="/mdesicion" element={<MetodoDecision />} />
      </Routes>

      <div name="footer">
        <Footer />
      </div>
    </>
  );
}

export default App;
