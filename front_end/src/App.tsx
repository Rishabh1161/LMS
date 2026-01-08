import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/auth/Home";
import SignUp from "./pages/auth/SignUp";
import Login from "./pages/auth/Login";

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/signup' element={<SignUp />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
