//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
//import Banner from "./Banner";
import Header from "./Header";
import Footer from "./Footer";
import Banner from "./Banner";


function App() {
  return (
    <div>

      {/* Header */}
      <Header />

      {/* Banner */}
      <Banner>
        <h1 className="text-center">Welcome to Your Mini Nursery</h1>
      </Banner>

      {/* Your plant list + form go here */}
      {/* <PlantList /> */}
      {/* <AddPlantForm /> */}

      {/* Footer */}
      <Footer />

    </div>
  )
}

export default App;

