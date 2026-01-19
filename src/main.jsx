import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {createBrowserRouter, createRoutesFromElements, Route, RouterProvider} from "react-router-dom";
import Home from "./Components/Home.jsx";
import JokeApp from "./JokeApp.jsx";
import RoastOrToastApp from "./Components/RoastOrToastApp.jsx";
import TicTacToeApp from "./Components/TicTacToeApp.jsx";
import WouldYouRather from "./Components/WouldYouRather.jsx";
import MemoryGame from "./Components/MemoryGame.jsx";

const router = createBrowserRouter(
    createRoutesFromElements(
        <>
        <Route path='/' element={<Home/>}></Route>
        <Route path='joke' element={<JokeApp/>}></Route>
        <Route path='roastortoast' element={<RoastOrToastApp/>}></Route>
        <Route path='tictactoe' element={<TicTacToeApp/>}></Route>
        <Route path='wouldyourather' element={<WouldYouRather/>}></Route>
        <Route path='memorygame' element={<MemoryGame/>}></Route>
        </>

    )
)

createRoot(document.getElementById('root')).render(
   <StrictMode>
    <RouterProvider router={router}/>
   </StrictMode>,
)
