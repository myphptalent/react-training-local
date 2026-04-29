import { useState } from "react";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
function App() {
  const [activePlayer, setActivePlayer] = useState('X');
  const [gameTurns, setGameTurns] = useState([]);
  
  function handleSelectSquare() {
    setActivePlayer((curActivePlayer) => curActivePlayer==='X' ? 'O' : 'X');
  }
  return (
    <main>
      {/* <h1>React Tic-Tac-Toe</h1> */}
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName="Player 1" symbol="X" isActive={activePlayer==='X'} />
          <Player initialName="Player 2" symbol="O" isActive={activePlayer==='O'} />
        </ol>
        <GameBoard onSelectSqure={handleSelectSquare} activePlayerSymbol={activePlayer}/>
      </div>
     <Log/>
    </main>
  )
};

export default App
