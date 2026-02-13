import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import './SecondPage.css'
import gif from './assets/hello.gif'

function App({ onNext }) {
  const [count, setCount] = useState(0)

  return (
    <div className="page">
      <div className="page2-card">
        {/* TOP GIF */}
        <div className="page2-topgif">
          <img
            src="https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif"
            
            alt="top gif"
          />
        </div>

        {/* MIDDLE ROW */}
        <div className="page2-middle">
          <div className="gif-box">
            <img
              src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbjhlaHFzMHlkMXltYnRubmg4NXlydWI0M3Vod3ZoOTdnMWZyNnNxcSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/S9oNGC1E42VT2JRysv/giphy.gif"
              alt="left gif"
            />
          </div>

          <div className="page2-text">
            <p>
              Você é o amor da minha vida. Meu parceira para cada instante da minha vida. Minha melhor amiga. Amo como rimos e brincamos, como estamos juntos nos bons e nos maus momentos, e não há ninguém com quem eu preferiria compartilhar minha vida. É por isso que te pergunto...  💕
            </p>
          </div>

          <div className="gif-box">
            <img
             src={gif}
            />
          </div>
          {/* </div><div class="gif-box" data-postid="16612504692226860496" data-share-method="host" data-aspect-ratio="1" data-width="100%"><a href="https://tenor.com/view/hello-gif-16612504692226860496">Hello GIF</a>from <a href="https://tenor.com/search/hello-gifs">Hello GIFs</a></div> <script type="text/javascript" async src="https://tenor.com/embed.js"></script> */}
        </div>

        {/* BOTTOM RIGHT BUTTON */}
        <button className="next-btn page2-next" onClick={onNext}>
          Next ➜
        </button>
      </div>
    </div>
  )
}

export default App
