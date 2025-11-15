import Shopping from "./Components/Shopping";
import { Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Cart from "./Components/Cart";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Shopping />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
}

export default App;
