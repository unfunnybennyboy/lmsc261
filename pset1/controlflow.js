/*
const minimumHeight = 4; // number
let myHeight = prompt("what's your height?"); // number
let isTallEnough = myHeight >= minimumHieight; // boolean

if (isTallEnough){
    print("Hop on!");
    print("enjoy, don't drop your keys!");
    print("smile for the picture");
    print("weeeeeeee");
    print("this is fucking amazing");

} else {
    print("get lost, chump!");
}

print("theme parks are so fun!");
*/

/*
let numberOfInstruments = prompt("How many instruments do you play?");
let isMusician = numberOfInstruments > 0;
let isMultiInstrumentalist = numberOfInstruments > 1 && numberOfInstruments <= 4;
let isABand = numberOfInstruments >= 5

if (isABand){
    print("Play us a song, you're the band!");


} else if(isMultiInstrumentalist){ // if requires boolean, else if requires boolean, else doesn't require boolean
    print("Join my band");

} else if(isMusician){
    print("Keep practicing");

} else {
    print("It's all good, everyone finds something they're good at eventually UwU");

}
*/

/*
let i = 0;
i += 1; // i = i + 1 // i++
print(i);
*/

// 'for' loop = most common way of loopnig

/*
for (let i = 0; i < 10; i++){

    print(i);

}

for (let mix = 0; mix < 6; mix++){
    print("mix me");
    print("you mixed me " + mix + " times!");
}
*/
/*
for (let det = 6; det > 0; det--){

    print("the bomb detonates in : " + det + " seconds!");
}
*/

/*
for(let partials = 1; partials <77; partials = partials += 2){

    print(1/(partials * partials));
}
*/

// THERMOSTAT
/*
let randomNumber = Math.random();
randomNumber *= 20;
randomNumber = Math.floor (randomNumber);
randomNumber -= 10;
print(randomNumber); // floating point = decimal 

if (randomNumber === 0){

    print("Guess nobody's touched the thermostat");

} else if (randomNumber > 0){

    print("Gee, it's getting warmer!");

} else if (randomNumber < 0){

    print("Sheesh, it's fuckin cold");
}
*/
/*
let foods = [
    "Boat noodles", 
    "Hamburger", 
    "Fish Tacos",
    "Shin Ramen", 
    "Krapao", 
    "Wendy's",
    "Chipotle",
    "Salad",
    "Donut",
    "Beef tacos"
]

for (let f = 0; f < foods.length; f++){
    print(foods[f]);
}
*/
/*
const remainingTickets = 6;
let numAudience = 3000;

for (let t = 0; t < numAudience; t++){
    if (t < remainingTickets){
        print ("here's the tix!");

    } else {
        print("bye bro-bitch");
    }

} 
*/

