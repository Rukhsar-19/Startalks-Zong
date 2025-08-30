import React from "react";

import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Styles/Commonstyles.css";
import "remixicon/fonts/remixicon.css";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Seeall from "./Components/Seeall";
import Home from "./Components/Home";
import Appdownloadpopover from "./Components/Appdownloadpopover";
import Categories from "./Components/Categories";
import Fullscreenmodal from "./Components/Fullscreenmodal";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/seeall" element={<Seeall />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/fullmodal" element={<Fullscreenmodal />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
