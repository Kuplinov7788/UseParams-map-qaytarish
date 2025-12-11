import React from "react";
import Header from "./Pages/Header";
import { Outlet } from "react-router-dom";
import SideBar from "./Components/SideBar";

const App = () => {
  return (
    <div>
      <Header />
      <div className="flex">
        <SideBar />
        <Outlet />
      </div>
    </div>
  );
};

export default App;
