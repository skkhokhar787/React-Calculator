import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css"; 
import { Routes, Route } from "react-router-dom";
import Calculator from "./Components/Calculator";
function App() {
  const [count, setCount] = useState(2);

  return (
    <>
       <Routes>
      <Route path="/" element={<Calculator />} />
    </Routes>
    </>
  );
}

export default App;
