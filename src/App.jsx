import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./screens/Home";
import Details from "./screens/Details";
import Login from "./screens/Login";
import Register from "./screens/Register";
import ForgotPass from "./screens/ForgotPass";
import { MainContext } from "./context/mainContext";
import { getUserID } from "./functions/getUserID";
import { getUserData } from "./functions/getUserData";
export default function App() {
  const [userData, setUserData] = useState();
  useEffect(() => {
    function getUserStuffReady() {
      const finalUserData = getUserData(setUserData);
      setUserData(finalUserData);
    }
    getUserStuffReady();
  }, []);
  const appContextValue = useMemo(() => {
    return {
      userData,
    };
  }, [userData]);
  return (
    <BrowserRouter>
      <MainContext.Provider value={appContextValue}>
        <Routes>
          <Route Component={Home} path="/" />
          <Route Component={Details} path="/book_details" />
          <Route Component={Login} path="/login" />
          <Route Component={Register} path="/register" />
          <Route Component={ForgotPass} path="/change_password" />
        </Routes>
      </MainContext.Provider>
    </BrowserRouter>
  );
}
