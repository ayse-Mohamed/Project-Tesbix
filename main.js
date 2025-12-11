const counter = document.querySelector("#counter")
const btnIncr = document.querySelector("#btnIncr")
const btnDecr = document.querySelector("#btnDecr")
const btnReset = document.querySelector("#btnReset")

const ikon10 = document.querySelector("#ikon_10")
const ikon20 = document.querySelector("#ikon_20")
const ikon30 = document.querySelector("#ikon_30")
const ikon40 = document.querySelector("#ikon_40")
const ikon50 = document.querySelector("#ikon_50")
const ikon100 = document.querySelector("#ikon_100")

let currentValue = 0
btnIncr.addEventListener("click", () =>{

    currentValue ++
    counter.innerHTML = currentValue


ikon10.style.display = "none"
ikon20.style.display = "none"
ikon30.style.display = "none"
ikon40.style.display = "none"
ikon50.style.display = "none"
ikon100.style.display = "none"

if(currentValue === 10){
    counter.style.color = "red"
    ikon10.style.display = "block"
}

else if(currentValue === 20){
    counter.style.color = "red"
    ikon20.style.display = "block"
}

else if(currentValue === 30){
    counter.style.color = "red"
    ikon30.style.display = "block"
}

else if(currentValue === 40){
    counter.style.color = "red"
    ikon40.style.display = "block"
}

else if(currentValue === 50){
    counter.style.color = "red"
    ikon50.style.display = "block"
}

else if(currentValue === 100){
    counter.style.color = "red"
    ikon100.style.display = "block"
}

else{
    counter.style.color = "black"
}

})


btnDecr.addEventListener("click", () =>{
     if(currentValue > 0){
 currentValue --
    counter.innerHTML = currentValue
     }
   


ikon10.style.display = "none"
ikon20.style.display = "none"
ikon30.style.display = "none"
ikon40.style.display = "none"
ikon50.style.display = "none"
ikon100.style.display = "none"

if(currentValue === 10){
    counter.style.color = "red"
    ikon10.style.display = "block"
}

else if(currentValue === 20){
    counter.style.display = "red"
    ikon20.style.display = "block"
}

else if(currentValue === 30){
    counter.style.display = "red"
    ikon30.style.display = "block"
}

else if(currentValue === 40){
    counter.style.display = "red"
    ikon40.style.display = "block"
}

else if(currentValue === 50){
    counter.style.display = "red"
    ikon50.style.display = "block"
}

else if(currentValue === 100){
    counter.style.display = "red"
    ikon100.style.display = "block"
}
else{
    counter.style.color = "black"
}

})

btnReset.addEventListener("click", () =>{

    currentValue = 0
    counter.innerHTML = currentValue
    counter.style.color = "black"


ikon10.style.display = "none"
ikon20.style.display = "none"
ikon30.style.display = "none"
ikon40.style.display = "none"
ikon50.style.display = "none"
ikon100.style.display = "none"



})


































































// const ikon_10 = document.querySelector("#ikon_10")
// const ikon_20 = document.querySelector("#ikon_20")
// const ikon_30 = document.querySelector("#ikon_30")
// const ikon_40 = document.querySelector("#ikon_40")
// const ikon_50 = document.querySelector("#ikon_50")
// const ikon_100 =document.querySelector("#ikon_100")

// let currentValue = 0
// btnIncr.addEventListener("click", () =>{
//     currentValue ++
//     counter.innerHTML = currentValue
//     ikon_10.style.display = "none"
//     ikon_20.style.display = "none"
//     ikon_30.style.display = "none"
//     ikon_40.style.display = "none"
//     ikon_50.style.display = "none"
//     ikon_100.style.display = "none"

//     if(currentValue === 10){
//         counter.style.color = "red"
//         ikon_10.style.display = "block"
//     }
//     else if(currentValue === 20){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }
//      else if(currentValue === 30){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }
//      else if(currentValue === 40){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }
//      else if(currentValue === 50){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }
//      else if(currentValue === 100){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }

//     else{
//         counter.style.color = "black"
//     }
// })

// btnDecr.addEventListener("click", () =>{
//     if(currentValue > 0){
//         currentValue --
//         counter.innerHTML = currentValue
//     }

//     ikon_10.style.display = "none"
//     ikon_20.style.display = "none"
//     ikon_30.style.display = "none"
//     ikon_40.style.display = "none"
//     ikon_50.style.display = "none"
//     ikon_100.style.display = "none"

//     if(currentValue === 10){
//         counter.style.color = "red"
//         ikon_10.style.display = "block"
//     }

//     else if(currentValue === 20){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }

//      else if(currentValue === 30){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }

//      else if(currentValue === 40){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     } else if(currentValue === 50){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     } else if(currentValue === 100){
//         counter.style.color = "red"
//         ikon_20.style.display = "block"
//     }
//      else{
//         counter.style.color = "black"
//     }
// })

// btnReset.addEventListener("click", () =>{
//     currentValue = 0
//     counter.innerHTML = currentValue
//     counter.style.color = "black"

//     ikon_10.style.display = "none"
//     ikon_20.style.display = "none"
//     ikon_30.style.display = "none"
//     ikon_40.style.display = "none"
//     ikon_50.style.display = "none"
//     ikon_100.style.display = "none"

// })




















// btnIncr.addEventListener("click", () =>{

//     currentValue ++
//     counter.innerHTML = currentValue
   
//    if(currentValue === 10){
//     counter.style.color = "red"
//    }

//    else if(currentValue === 10){
// counter.style.imoj ("👍")
//    }
    
   
//    else{
//     counter.style.color = "black"

//    }
// })


// btnDecr.addEventListener("click", () =>{
//     if(currentValue > 0){
//   currentValue --
//     counter.innerHTML = currentValue
//     }

//      if(currentValue === 10){
//     counter.style.color = "red"
    
//    }
  
   
//    else{
//     counter.style.color = "black"

//    }
  
// })
// console.log(counter)
// btnReset.addEventListener("click", () =>{
//     currentValue = 0
//     counter.innerHTML = currentValue
// })

