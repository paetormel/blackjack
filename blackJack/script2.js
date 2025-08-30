// // let featuredPost = [
// //     'Check out my Netflix clone',
// //     "Heres's the code of my project",
// //     "I've just relaunched my portfolio",
// //     "hi"
// // ]

// // for(i = 0; i < featuredPost.length; i++){
// //     console.log(featuredPost[i])
// // }

// // 

// // let sentence = ["Hello ", "my ", "name ", "is ", "Ormel "]
// // let greetingEl = document.querySelector("#greeting-el")

// // for(i = 0; i < sentence.length; i++){
// //     greetingEl.textContent += sentence[i]
// // }

// // 

// let player1Time = 102
// let player2Time = 107

// function getFastestRaceTime(){
//     if(player1Time < player2Time){
//         return player1Time
//     }else if(player2Time < player1Time){
//         return player2Time
//     }else{
//         return player1Time
//     }
// }

// // let fasterRace = getFastestRaceTime()
// // console.log(getFastestRaceTime())

// function totalRace(){
//     return player1Time + player2Time
// }

// let sum = totalRace()

// console.log(sum) 

// let randomNumber = Math.random()
// console.log(randomNumber)


// function rollDice(){
//     let randomNumber = Math.floor(Math.random() * 6) + 1
//     return randomNumber
// }

// let diceNum = rollDice()

// console.log(diceNum)

// let hasSolveChallenge = false
// let hasHintsLeft = false

// if(hasSolveChallenge === false || hasHintsLeft === false){
//     showSolution()
// }


// function showSolution(){
//     console.log("Generating Certificate...") 
// }
// let likeDocumentaries = true
// let likeStartups = true

// if(likeDocumentaries === true || likeStartups === false){
//     recommendMovie()
// }

// function recommendMovie(){
//     console.log("Hey, check out this new film we think you will like!")
// }

// let person = {
//     name: "ormel",
//     age:20,
//     country: "philippines"
// }

// function logData(){
//     console.log(person.name + " is " + person.age + " years old and is from " + person.country)
// }

// logData()

// let age = 18

// if(age < 6){
//     console.log("Free")
// } else if(age <= 17){
//     console.log("child discount")
// } else if(age <= 26){
//     console.log("student discount")
// } else if(age <= 66){
//     console.log("full price")
// } else{
//     console.log("senior citizen discount")
// }

// let largeCountries = ["China", "India", "USA", "Indonesia", "Pakistan"]

// for(i = 0; i < largeCountries.length; i++){
//     console.log(largeCountries[i])
// }

// let largeCountries = ["Tuvalu", "India", "USA", "Indonesia", "Monaco"]

// largeCountries.pop()
// largeCountries.push("Pakistan")
// largeCountries.shift()
// largeCountries.unshift("China")

// console.log(largeCountries)

// let dayOfMonth = 13
// let weekDay = "Tuesday"

// if(dayOfMonth === 13 && weekDay === "Tuesday"){
//     console.log("scary")
// }

// let hands = ["rock", "paper", "scissor"]

// function getHand(){
//     let randomIndex =Math.floor(Math.random() * 3)
//     return hands[randomIndex]
// } 

// console.log(getHand())

let fruit = ["apple", "orange", "apple", "apple", "orange"]
let appleShelf = document.getElementById("apple-shelf")
let orangeShelf = document.getElementById("orange-shelf")

function sortFruits(){
    for(i = 0; i < fruit.length; i++){
        if(fruit[i] === "apple"){
            appleShelf.innerHTML += "apple"
        }else if (fruit[i] === "orange"){
            orangeShelf.innerHTML += "orange"
        }

    }
}

sortFruits()