import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import ItemDetails from "./pages/ItemDetails"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <Home/> } />
        <Route path="/item/:id" element={ <ItemDetails/> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
