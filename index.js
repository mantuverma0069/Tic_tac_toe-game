let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

const winPatterns =
 [[0,1,2],
 [3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");

};


boxes.forEach((box) =>{
    box.addEventListener("click",() => {
        if(turnO){
        box.innerText = "O";
         turnO = false;
}
    else{
        box.innerText = "X";
        turnO = true;
    }
    box.disabled = true;

    checkwinner();

    });
});

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner} player`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

   const checkwinner = () => {
    for(let pattern of winPatterns){
   let positionVal1 = boxes[pattern[0]].innerText;
   let positionVal2 = boxes[pattern[1]].innerText;
    let positionVal3 = boxes[pattern[2]].innerText;

    if(positionVal1 != "" && positionVal2 != "" && positionVal3 != "" ){
        if(positionVal1 === positionVal2 && positionVal2 === positionVal3){
            // console.log("Winner",positionVal1);
            showWinner(positionVal1);
        }
    }
 }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);

