import React from 'react'
import {
  createRoutesFromElements,
  createBrowserRouter,
  Route,
  RouterProvider,
} from "react-router-dom";
import Login from './Pages/Login';
import Registration from './Pages/Registration';
import Home from './Pages/Home';

function App() {

  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
       <Route path="/" element={<Login />}></Route>
       <Route path="/signup" element={<Registration />}></Route>
       <Route path="/home" element={<Home />}></Route>
      </Route>
    )
  );

  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
