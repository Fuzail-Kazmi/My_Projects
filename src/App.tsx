import React from "react";
import Header from "./components/header"

const Index = React.lazy(() => import('./layout/landingPage'));


function App() {

  return (
    <>
    <Header/>
    <Index/>
    </>
  )
}

export default App
