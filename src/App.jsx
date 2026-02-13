import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FirstPage from "./FirstPage"
import SecondPage from './SecondPage'
import ThirdPage from './ThirdPage'

function App() {
  const [count, setCount] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)

    const goToNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };


  return (
    <>
      {currentPage === 1 && <FirstPage onNext={goToNextPage} />}
      {currentPage === 2 && <SecondPage onNext={goToNextPage} />}
      {currentPage === 3 && <ThirdPage/>}
    </>
  )
}

export default App
