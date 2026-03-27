const board = ["","","","","","","","",""]

const wins = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]

const body = $("#cont")

body.css({
  display:"grid",
  gridTemplateColumns:"1fr 1fr 1fr",
  gap:"10px"
})

let player = "X"

for(let i=0;i<9;i++){

  const box = $(`<div class="box"></div>`)

  box.css({
    border:"1px solid",
    height:"180px",
    width :"180px",
    display:"flex",
    background:"red",
    color :"white",
    justifyContent:"center",
    alignItems:"center",
    fontSize:"100px",
    cursor:"pointer"
  })

  body.append(box)

  box.on("click",()=>{

    if(board[i] !== "") return

    board[i] = player
    box.text(player)

    let winner = false

    wins.forEach(win=>{

      if(
        board[win[0]] &&
        board[win[0]] == board[win[1]] &&
        board[win[1]] == board[win[2]]
      ){
        alert(player + " wins!")
        winner = true
      }

    })

    if(!winner && !board.includes("")){
      alert("Draw!!")
    }

    player = player == "X" ? "O" : "X"

  })

}