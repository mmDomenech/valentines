import { useState } from "react";
import "./ThirdPage.css";

export default function App() {
  const [showPickAgain, setShowPickAgain] = useState(false);
  const [noVisible, setNoVisible] = useState(true);
  const [finalYes, setFinalYes] = useState(false);

  // Replace these with your own GIFs (Tenor direct .gif links or /public paths)
  const gifs = {
    main: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYXBwenZxODlraXZtZDJma3Z4dGF2ZG52ZXZ1MGw0a2ljc2E5bzR1ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/rmdkbgQPWbprG/giphy.gif",

    pickLeft: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnNienIwZjluN2d0ZW9pMXdkY3d1dW1ucjlzajJxaG40dmlidXpnNSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/YmVNzDnboB0RQEpmLr/giphy.gif",
    pickRight: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWhrbGdsejh0azh4dGx4dHBubnR3NHQyNnl1NTg3cmF6MjV4amt0ZyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/BSrfMLeT9FkUZG5fLq/giphy.gif",

    yesCenter: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdjh1ZHU3ZWRnZGFpbjZsMDA1N2I1M291cGN2NGxoczB5cXI4OGcwZSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LbC9yf16pIS74lXTDc/giphy.gif",
    yesExtraLeft: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdGw1dXdybmY5Ym9tbGttang5enRzenl2M3VrZjF6ZmRlaGl6MnM3ayZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Rfwlp9c5bA7R3s7Y5D/giphy.gif",
    yesExtraRight: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcmkxY3M4YWhianNmam0xZDN0c3h5NHNmbjNxcHE4MnB2ZWZhNmozcCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/ETgHJ0OOWzryiP9E4n/giphy.gif",

    // Full page background GIF
    yesBg: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZGl5Zmt5d2dkbjJtd25hZ3l1bW40dDF3aWM1bzJzdzJ0bzNwZnJtMyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/5jT0jaNDsM6Ik7X9yq/giphy.gif",
  };

  const onYes = () => setFinalYes(true);

  const onNoClick = () => {
    setShowPickAgain(true);
    setNoVisible(true);
  };

  return (
    // When finalYes is true, we add a class AND render a full-screen background gif
    <div className={`page ${finalYes ? "page--yes" : ""}`}>
      {finalYes && (
        <img
          className="yes-bg"
          src={gifs.yesBg}
          alt="celebration background"
        />
      )}

      <div className="page-content">
        <div className="header">
          <h1>do you want to be my valentines? 💘</h1>
        </div>

        {/* MAIN AREA */}
        <div className="final-row">
          {/* MAIN GIF — only show before No is clicked and before Yes */}
          {!showPickAgain && !finalYes && (
            <div className="final-gif fade-in">
              <img src={gifs.main} alt="main gif" />
            </div>
          )}

          {/* PICK AGAIN PANEL — replaces main gif after No */}
          {showPickAgain && !finalYes && (
            <div className="pick-panel fade-in">
              <h2 className="pick-title">PICK AGAIN!!!</h2>

              <div className="pick-gifs">
                <div className="pick-gifbox">
                  <img src={gifs.pickLeft} alt="pick gif left" />
                </div>
                <div className="pick-gifbox">
                  <img
                    src={gifs.pickRight}
                    alt="pick gif right"
                    className="gif-flip"
                  />
                </div>
              </div>
            </div>
          )}

          {/* YES STATE: 3 GIFS (extra left + center + extra right) */}
          {finalYes && (
            <div className="yes-gif-grid fade-in">
              <div className="yes-gif big">
                <img src={gifs.yesExtraLeft} alt="extra yes left" />
              </div>

              <div className="yes-gif big">
                <img src={gifs.yesCenter} alt="yes center gif" />
              </div>

              <div className="yes-gif big">
                <img
                  src={gifs.yesExtraRight}
                  alt="extra yes right"
                  className="gif-flip"
                />
              </div>
            </div>
          )}
        </div>

        {/* BUTTONS */}
        {!finalYes && (
          <div className="final-buttons">
            <button className="yes-btn" onClick={onYes}>
              Yes 💖
            </button>

            {noVisible && (
              <button
                className="no-btn"
                onClick={onNoClick}
                onMouseEnter={() => setNoVisible(true)}
              >
                No 🙃
              </button>
            )}
          </div>
        )}

        {/* SUCCESS TEXT */}
        {finalYes && (
          <div className="final-success fade-in">
            <p>SE E PRA BOMBAR... BOMBOU!!! 😭💖 </p>
          </div>
        )}
      </div>
    </div>
  );
}
