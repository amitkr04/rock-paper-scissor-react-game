import React, { useEffect, useState } from "react";
import rock from "../assets/icons8-fist-67 1.png";
import paper from "../assets/icons8-hand-64 1.png";
import scissors from "../assets/scissor.png";
import "../components/GameBoard.css";
import Home from "../pages/Home";
const GameBoard = ({ onPlayerWin }) => {
  const choices = ["rock", "paper", "scissors"];
  const icons = { rock, paper, scissors };

  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [subResult, setSubResult] = useState("");

  const [scores, setScores] = useState(() => {
    const saved = localStorage.getItem("rps-scores");
    return saved ? JSON.parse(saved) : { player: 0, computer: 0 };
  });

  const playGame = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    if (choice === compChoice) {
      setResult("TIE UP");
    } else if (
      (choice === "rock" && compChoice === "scissors") ||
      (choice === "scissors" && compChoice === "paper") ||
      (choice === "paper" && compChoice === "rock")
    ) {
      setResult("YOU WIN");
      setSubResult("AGAINST PC");
      setScores((prev) => ({ ...prev, player: prev.player + 1 }));
      onPlayerWin();
    } else {
      setResult("YOU LOST");
      setSubResult("AGAINST PC");
      setScores((prev) => ({ ...prev, computer: prev.computer + 1 }));
    }
  };

  const handlePlayAgain = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
  };

  useEffect(() => {
    localStorage.setItem("rps-scores", JSON.stringify(scores));
  }, [scores]);

  const getChoiceColor = (choice) => {
    switch (choice) {
      case "rock":
        return "#0074b6";
      case "scissors":
        return "#bd00ff";
      case "paper":
        return "#ffa943";
      default:
        return "transparent";
    }
  };

  return (
    <>
      <div>
        <Home scores={scores} />
      </div>
      <div className="board">
        {!playerChoice && !computerChoice ? (
          <div className="triangle">
            <div
              className="line"
              style={{
                width: "145px",
                top: "50px",
                left: "170px",
                transform: "rotate(60deg)",
              }}
            />
            <div
              className="line"
              style={{
                width: "145px",
                top: "60px",
                left: "150px",
                transform: "rotate(120deg)",
              }}
            />
            <div
              className="line"
              style={{
                width: "200px",
                top: "220px",
                left: "50px",
                transform: "rotate(0deg)",
              }}
            />

            <div className="circle rock" onClick={() => playGame("rock")}>
              <img src={rock} alt="rock" width="40" />
            </div>

            <div className="circle paper" onClick={() => playGame("paper")}>
              <img src={paper} alt="paper" width="40" />
            </div>

            <div
              className="circle scissors"
              onClick={() => playGame("scissors")}
            >
              <img src={scissors} alt="scissors" width="40" />
            </div>
          </div>
        ) : (
          // Result screen
          <div className="result-container">
            <div className="choice-section">
              <h4>YOU PICKED</h4>
              <div
                className={`circle ${
                  result === "YOU WIN" ? "winner-glow" : ""
                }`}
                style={{
                  border: `8px solid ${getChoiceColor(playerChoice)}`,
                }}
              >
                <img src={icons[playerChoice]} alt={playerChoice} />
              </div>
            </div>

            <div className="result-message">
              <h3>{result}</h3>
              <h5>{subResult}</h5>
              <div className="button-group">
                <button onClick={handlePlayAgain}>PLAY AGAIN</button>
              </div>
            </div>

            <div className="choice-section">
              <h4>PC PICKED</h4>
              <div
                className={`circle  ${
                  result === "YOU LOST" ? "pc-winner-glow" : ""
                }`}
                style={{
                  border: `8px solid ${getChoiceColor(computerChoice)}`,
                }}
              >
                <img src={icons[computerChoice]} alt={computerChoice} />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default GameBoard;
