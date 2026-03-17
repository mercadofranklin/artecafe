import React from "react";
import Header from "./components/Header.jsx";
import RoomsCard from "./components/Menus.jsx";
import Biografia from "./components/Biografia.jsx";
import History from "./components/History.jsx";
import Reservas from "./components/Reservas.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./sections/Hero.jsx";
import Menu from "./sections/Menu.jsx";



function App(){
  return (
    <>
    <Header />
    <Hero />
    <Menu />
    <Biografia />
    <History />
    <Reservas />
    <Footer />
    </>
  );
}
export default App;
