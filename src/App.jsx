import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home";
import Seafood from "./pages/seafood/Seafood";
import Pork from "./pages/pork/Pork";


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/seafood" element={<Seafood />} />
        <Route path="/pork" element={<Pork/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App;
