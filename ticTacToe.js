// Reference Guide

// Immediately Invoked Function Expression (IIFE) example
(() => console.log("Hi"))();

// Factory Function example
function createPerson(name){
    const age = 23;
    return {name, age};
};

const person1 = createPerson("John");
console.log(person1);




// Actual Game Code
const Gameboard = {
    row: 3,
    column: 3,
    board: [], 
    createBoard: function (){

        for (let i = 0; i < this.row; i++) {
            this.board.push(`row: ${i}`);
            
            for (let j = 0; j < this.column; j++) {
            this.board.push(`column: ${j}`); // Button placed here  
            }
        }
    }
};

// Semantically wrong I know T_T Placeholder for now
const GameManager = {
    matchThreeTiles: null,
    matchDrawTiles: null,
    isTileEmpty: null,
    occupiedTile: [] // Keeps track of interactable buttons
};

function createPlayer(name){
    const player = name;
    const activeStatus = true;

    return {player, activeStatus};
}

Gameboard.createBoard();

console.log(Gameboard.board);
;