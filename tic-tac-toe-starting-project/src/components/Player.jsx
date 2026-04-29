import { useState } from "react";
export default function Player({initialName, symbol, isActive}) {
    const [playerName, setPlayerName] = useState(initialName);
    const [isEditing, setIsEditing] = useState(false);


    function handleEditClick() {
        //setIsEditing((isEditing) => !isEditing);
        setIsEditing((editing) => !editing);
        console.log("Edit button clicked for", playerName);
    }

    function handleChange(e) {
        setPlayerName(e.target.value);
    }
    
    let editablePlayerName = <span className="player-name">{playerName}</span>;
    if(isEditing) {
        editablePlayerName = <input type="text" required value={playerName} onChange={handleChange} />;
    }

    return (
        <li className={ isActive ? 'active' : undefined }>
            <span className="player">
                {editablePlayerName}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEditClick}>{isEditing ? "Save" : "Edit"}</button>
        </li>
    );
}