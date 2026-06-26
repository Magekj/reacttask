import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Services from "./pages/Services";
import ServiceOne from "./pages/ServiceOne";
import ServiceTwo from "./pages/ServiceTwo";
import Contact from "./pages/Contact";

import "./App.css";


function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/about" element={<About/>}/>

<Route path="/products" element={<Products/>}/>

<Route path="/product/:id" element={<ProductDetails/>}/>


<Route path="/services" element={<Services/>}>

<Route path="one" element={<ServiceOne/>}/>

<Route path="two" element={<ServiceTwo/>}/>

</Route>


<Route path="/contact" element={<Contact/>}/>


</Routes >


</BrowserRouter>

)

}

export default App;