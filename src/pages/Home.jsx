import React from "react";
import "../pages/HomeStyle.css";

const Home = ({ scores }) => {
  return (
    <>
      <div className="container">
        <div className="title">
          <div>ROCK</div>
          <div>PAPER</div>
          <div>SCISSORS</div>
        </div>

        <div className="score-board">
          <div className="score-box">
            <span>
              COMPUTER
              <br />
              SCORE
            </span>
            <h2>{scores.computer}</h2>
          </div>
          <div className="score-box">
            <span>
              YOUR
              <br />
              SCORE
            </span>
            <h2>{scores.player}</h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
