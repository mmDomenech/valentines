import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import './FirstPage.css'

function App({ onNext }) {
  const [count, setCount] = useState(0)
 const [showNextGif, setShowNextGif] = useState(false);

  return (
    <>
      <div className='page'>
        <div className='header'>
          <h1>Oi minha Fofinha</h1>
          <h3>Click on <button className='firstBtn' onClick={onNext}>Next</button></h3>
        </div>
        <div className='gif-row'>
          <div className='gif-box2'><img src='https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjhlaHFzMHlkMXltYnRubmg4NXlydWI0M3Vod3ZoOTdnMWZyNnNxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/rfLAnHKzt1PIUiZNPR/giphy.gif
'/></div>
          <button className='next-btn' onClick={() => setShowNextGif(true)}>Next</button>
          <div className='gif-box' id='two'><img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjhlaHFzMHlkMXltYnRubmg4NXlydWI0M3Vod3ZoOTdnMWZyNnNxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/rfLAnHKzt1PIUiZNPR/giphy.gif"/></div>
        </div>

        {showNextGif && (
          <div className="gif-box large-gif fade-in">
        <h3 className='h32'>Not there KKK</h3>
          
          <img
            src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExNDQ1aGJkMnViOXVndHg1MWV2NHViNmpoNG4zcW01eWd1eHV2ZGNlYyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/ZqlvCTNHpqrio/giphy.gif"
            alt="next gif"
          />
          </div>
        )}


      </div>

    </>
  )
}

export default App
