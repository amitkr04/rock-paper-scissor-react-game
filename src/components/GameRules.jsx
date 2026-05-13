import React from "react";
import "../components/GameRules.css";

const GameRules = ({ onClose }) => {
  return (
    <div className="rules-container">
      <div className="rules-header">
        <h3>Game Rules</h3>
        <button className="close-btn" onClick={onClose}>
          X
        </button>
      </div>
      <ul className="rules-list">
        <li>Rock beats scissors, scissors beat paper, and paper beats rock.</li>
        <li>
          Agree ahead of time whether you’ll count off “rock, paper, scissors,
          shoot” or just “rock, paper, scissors.”
        </li>
        <li>
          Use rock, paper, scissors to settle minor decisions or simply play to
          pass the time.
        </li>
        <li>
          If both players lay down the same hand, each player lays down another
          hand.
        </li>
      </ul>
    </div>
  );
};

export default GameRules;
