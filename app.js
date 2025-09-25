let userScore =0;
let compScore =0;

const choices = document.querySelectorAll(".choice");
const hi = document.querySelector("#msg");
const gamescores = document.querySelector("#user-score");
const gamscores = document.querySelector("#comp-score");
const won = document.querySelector(".inner");
const games = document.querySelector(".game");
const ga = document.querySelector(".win");
const newrock= document.querySelector(".newgame");


const computer= ()=>{
     const option=["rock","paper","scissors"]
     const ranmID=Math.floor(Math.random()*3)
     return option[ranmID]
}


  newrock.addEventListener("click",()=>{
     games.classList.remove("hide")
      won.classList.add("hide")
  })


const whowin=()=>{
  if(userScore,compScore>10){ 
  won.classList.remove("hide")
   games.classList.add("hide")
   
}

}

const showwinners=(userchoices,computerchoices)=>{
    if(userchoices){
        console.log("you win")
        userScore++;
        gamescores.innerText=userScore
        msg.innerText='You Win!'
         msg.style.backgroundColor = "#0c8e03ff";
         
        }
        else{
            console.log("you loss")
            compScore++;
        gamscores.innerText=compScore
            msg.innerText="You Loss"
         msg.style.backgroundColor = "#e50707ff";
         whowin()
        }
    
}

const rules =(userchoices,computerchoices)=>{
     if(userchoices === computerchoices){
      console.log("Game is draw")
       msg.innerText="Draw"
         msg.style.backgroundColor = "#0a038eff";
      }
      else{
        let userchoices=true
        if(userchoices==="rock"){
        userchoices=computerchoices==="scissors" ? true : false
        }
        else if (userchoices==="paper"){
            userchoices=computerchoices==="rock" ? true : false
        }
        else{
          userchoices=computerchoices==="paper"? true : false
        }
        showwinners(userchoices) 
      }
}

choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
       let userchoices= choice.getAttribute("id")
       console.log("USER CHOICE=",userchoices)
       const computerchoices=computer()
       console.log("COMPUTER CHOICE=",computerchoices)
     rules(userchoices,computerchoices)
    })
})