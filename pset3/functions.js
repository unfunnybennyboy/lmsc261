/*
function formatName(nameToFormat, isFeelingMean){
    let greeting;
    if (isFeelingMean){
        greeting = "boooooo ";

    }else {
        greeting = "hiiiiii ";

    }


    let formatted = greeting + nameToFormat;
    return formatted;
}

let messageToPrint = formatName("british Ben", true);
print(messageToPrint);
*/

/*
function cakeDivision(numAttendee){

    let cakeInRadian = Math.PI * 2;
    return cakeInRadian / numAttendee;

}

let angle = cakeDivision(15);
print(angle);
*/

// halloween costumes
/*
function selCostume(mySel){
    // let index = 1;
    let costumes = ["cat",
                    "spongebob",
                    "slutty pumpkin",
                    "reaper"];
                                  
    if (mySel > 3) mySel = 3

    let costumeSel = costumes[mySel];
    return (costumeSel);
}

let myNumber = Math.random();
let costume = selCostume(0);
print("my costume is: " + costume);
*/

function isItemToBeTossed(item = "cat"){
    let itemToToss = "Moldy Towel";
    if (itemToToss === item){
        return true;

    } else {
        return false;

    }
}

if match = isItemToBeTossed ("Moldy Towel");
print(match);