import { useState } from "react"
import Navbar from "./Components/Navbar"
import NewsBorad from "./Components/NewsBorad"
import NewsItems from "./Components/NewsItems"

function App() {
  const [catagory, setCatagory] = useState("general")
  return (
    <>
      <Navbar setCatagory={setCatagory} />
      <NewsBorad catagory={catagory} />
      <NewsItems />
    </>
  )
}

export default App
