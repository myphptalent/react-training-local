import { useState } from "react";
const initialGameBoard = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
];
export default function GameBoard({ onSelectSqure , activePlayerSymbol}) {
    const [gameBoard, setGameBoard] = useState(initialGameBoard);
    
    function handleSelectSquare(rowIndex, colIndex){
        setGameBoard((previousGameBoard) => {
            const updatedBorad = [...previousGameBoard.map(innerArray => [...innerArray])];
            updatedBorad[rowIndex][colIndex] = activePlayerSymbol;
            return updatedBorad;
        });
        onSelectSqure();
    }

    return ( <ol id="game-board">
        {gameBoard.map((row, rowIndex) => <li key={rowIndex}>
            <ol>
                {row.map((col,colIndex) => <li key={colIndex}> <button onClick={() => handleSelectSquare(rowIndex, colIndex)}>{col}</button></li> )}
            </ol>
            </li>)}
    </ol>);
}