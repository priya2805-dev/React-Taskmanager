import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
let router = createBrowserRouter([
    {path:"/",element:<Register/>},
    {path:"/login" , element:<Login/>},
     {path:"/profile" , element:<Profile/>}
])

const App = () => {
  return (
    <div>
     <RouterProvider router={router}/>
    </div>
  );
};

export default App;
