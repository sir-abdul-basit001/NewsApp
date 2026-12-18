import { useState } from "react"
import Navbar from "./Components/Navbar"
import NewsBorad from "./Components/NewsBorad"

function App() {
  const [catagory, setCatagory] = useState("general")
  const [country, setCountry] = useState("us")

  return (
    <>
      <Navbar
        setCatagory={setCatagory}
        country={country}
        setCountry={setCountry}
      />

      <NewsBorad catagory={catagory} country={country} />
    </>
  )
}

export default App
