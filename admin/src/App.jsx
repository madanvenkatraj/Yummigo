import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import { Route, Routes } from "react-router-dom";
import Add from "./pages/Add/Add";
import AddCategory from "./pages/AddCategory/AddCategory";
import CategoryList from "./pages/CategoryList/CategoryList";
import EditCategory from "./pages/EditCategory/EditCategory";
import List from "./pages/List/List";
import Orders from "./pages/Orders/Orders";
import Settings from "./pages/Settings/Settings";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Login from "./components/Login/Login";

const App = () => {
  const url = "http://localhost:8081";
  return (
    <div>
      <ToastContainer />
      <Navbar />
      <hr />
      <div className="app-content">
        <Sidebar />
        <Routes>
          <Route path="/" element={<Login url={url}/>} />
          <Route path="/add-category" element={<AddCategory url={url}/>} />
          <Route path="/category-list" element={<CategoryList url={url}/>} />
          <Route path="/edit-category/:categoryId" element={<EditCategory url={url}/>} />
          <Route path="/add" element={<Add url={url}/>} />
          <Route path="/list" element={<List url={url}/>} />
          <Route path="/orders" element={<Orders url={url}/>} />
          <Route path="/settings" element={<Settings url={url}/>} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
