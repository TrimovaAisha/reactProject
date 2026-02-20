import { BrowserRouter, Routes, Route } from "react-router-dom";
import Registration from "./pages/Registration";
import Menu from "./pages/Menu";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/menu/:name" element={<Menu />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;