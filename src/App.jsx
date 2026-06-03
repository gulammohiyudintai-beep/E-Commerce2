import {  BrowserRouter,  Route, Routes } from "react-router-dom";
import "./App.css";

import { useState } from "react";
import NavScrollExample from "./componnet/Navbar";
import Section from "./componnet/Section";
import View from "./Pages/Viewdetail";
import Addtocart from "./Pages/Addtocart";
import Wishlist from "./Pages/Wishlist";



function App() {
  const [search, setSearch] = useState("");
  const [category,setcategory] = useState("")
const [sortOrder, setSortOrder] = useState("");

  return (
    <BrowserRouter>
      <NavScrollExample search={search} setSearch={setSearch} category={category} setcategory={setcategory} />

      <Routes>
        <Route path="/" element={<Section search={search} category={category} setcategory={setcategory}  />} />
         <Route path="/View-details/:id" element={<View />} />
         <Route path="/view-cart" element={<Addtocart />} />
         <Route path="/wishlist" element={<Wishlist />} /> 

      </Routes>
    </BrowserRouter>
  );
}

export default App;