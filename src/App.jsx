import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./screens/Home";
import Details from "./screens/Details";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route Component={Home} path="/" />
        <Route Component={Details} path="/details" />
      </Routes>
    </BrowserRouter>
  );
}
