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
import Profile from "./screens/Profile";
export default function App() {
  const [userData, setUserData] = useState();
  useEffect(() => {
    async function getUserStuffReady() {
      const userId = await getUserID();
      getUserData(setUserData, userId);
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
          <Route Component={Profile} path="/profile" />
        </Routes>
      </MainContext.Provider>
    </BrowserRouter>
  );
}
