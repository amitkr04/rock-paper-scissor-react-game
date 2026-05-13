import { useState } from "react";
import "./App.css";
import GameRules from "./components/GameRules";
import GameBoard from "./components/GameBoard";
import winnerImage from "../src/assets/Vector.png";
import winnerStar from "../src/assets/Group 5.png";

function App() {
  const [showRules, setShowRules] = useState(false);
  const [playerWon, setPlayerWon] = useState(false);
  const [showWinnerScreen, setShowWinnerScreen] = useState(false);

  // Called when player wins
  const handlePlayerWin = () => {
    setPlayerWon(true);
  };

  // Reset for final screen
  const handlePlayAgain = () => {
    setShowWinnerScreen(false);
    setPlayerWon(false);
  };

  return (
    <>
      <div>
        {!showWinnerScreen && <GameBoard onPlayerWin={handlePlayerWin} />}

        {showWinnerScreen && (
          <div className="final-winner-screen">
            <div className="image-wrapper">
              <img src={winnerStar} alt="Winner-star" className="winner-star" />
              <img src={winnerImage} alt="Winner-cup" className="winner-cup" />
            </div>
            <div className="hurray-text">
              <h2>HURRAY!!</h2>
              <p>YOU WON THE GAME</p>
            </div>
            <button onClick={handlePlayAgain}>PLAY AGAIN</button>
          </div>
        )}
      </div>

      <div className="button-bar">
        {showRules && <GameRules onClose={() => setShowRules(false)} />}
        {playerWon && !showWinnerScreen && (
          <button
            onClick={() => setShowWinnerScreen(true)}
            className="next-btn"
          >
            NEXT
          </button>
        )}
        <button onClick={() => setShowRules(true)} className="rules-btn">
          RULES
        </button>
      </div>
    </>
  );
}

export default App;
