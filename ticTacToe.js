/* Reference Guide
**
** Immediately Invoked Function Expression (IIFE) ** example
**  (() => console.log("Hi"))();
**
**
** Factory Function example
**  function createPerson(name){
**      const age = 23;
**      return {name, age};
**  };
**
** const person1 = createPerson("John");
** console.log(person1);
*/


/*
** Total Possibilities: 
**  | X | X | X |  | 0 | 1 | 2 |  
**  | X | X | X |  | 3 | 4 | 5 |  
**  | X | X | X |  | 6 | 7 | 8 |
** 
** Single-line matches
**  | X | X | X |  [0, 1, 2] || [3, 4, 5] || [6, 7, 8] 
**  | X |    
**  | X |  [0, 3, 6] || [1, 4, 7] || [2, 5, 8] 
**  | X |  
**
** Diagonal matches
**  | X |                    | X |
**      | X |            | X |
**          | X |    | X |
**
**      [0, 4, 8] || [2, 4, 6]
**
** Winning Conditions:
** [0, 1, 2] || [3, 4, 5] || [6, 7, 8]
** [0, 3, 6] || [1, 4, 7] || [2, 5, 8]
** [0, 4, 8] || [2, 4, 6]
**
** If any player's chosen options matches these arbitary arrays, player wins. 
** If both players' chosen options don't match these arbitary arrays. Game is a draw.
*/



// Actual Game Code
const matchingWinTiles = [
                        [0, 1, 2], [3, 4, 5], 
                        [6, 7, 8], [0, 3, 6], 
                        [1, 4, 7], [2, 5, 8], 
                        [0, 4, 8], [2, 4, 6]
];

const Players = {}; // Players Object


const Gameboard = {
    row: 3,
    column: 3,
    board: [], 
    createBoard: function (){

        for (let i = 0; i < this.row; i++) {
            for (let j = 0; j < this.column; j++) {
            this.board.push("-"); // Button placed here  
            }
        }
        console.log(this.board);
    }
};

// Semantically wrong I know T_T Placeholder for now
const GameManager = {

};

function putInput(index, value){
    if (index > Gameboard.board.length || index < 0){
        console.log("Insert any number less than 9");
    } else {
        Gameboard.board[index] = value;
    }
}

/* Check win condition
** Change the following appropriately:
** arr --> Gameboard.board
** gridArr --> boardArray
*/
function checkWin(array){

    matchingWinTiles.some(winTiles => {
    const gridArr = array;
    const sequence = [gridArr[winTiles[0]], gridArr[winTiles[1]], gridArr[winTiles[2]]]

    console.log(sequence);
    console.log("-------------");

    if(sequence[0] === "X" && sequence[1] === "X" && sequence[2] === "X"){
        console.log("Winner!");
        // Add Stop game and Restart game functions here
    } else if(sequence[0] === "O" && sequence[1] === "O" && sequence[2] === "O"){
        console.log("Winner!");
        // Add Stop game and Restart game functions here
    }
})
}


// Player Functionality
function createPlayer(name){
    const playerName = name
    
    let score = 0
    const getScore = () => score;
    const incrementScore = () => { score++; };
    
    return {playerName, getScore, incrementScore};
}

function appendPlayer(name){
    const player = createPlayer(name);
    Players[name] = player;
    console.table(Players);
}