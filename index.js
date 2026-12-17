// import mathAction from "./mathActions/mathAction.js";

// console.log(mathAction.add(1,5))
// console.log(mathAction.substract(2,5))
// console.log(mathAction.multiply(8,5))
// console.log(mathAction.divide(10,5))
// console.log(mathAction.divide(10,0))

/////////////

// import User from "./user/user.js";

// console.log(`Number of users is ${User.getUserCount()}`)
// const user1 = new User()
// console.log(`Number of users is ${User.getUserCount()}`);
// const user2 = new User()
// console.log(`Number of users is ${User.getUserCount()}`);

// console.log(`user ID is ${user2.getID()}`)

//////////////

import Bus from "./transports/Bus.js";
import Car from "./transports/car.js";
import Bicycle from "./transports/bicycle.js";
import Tram from "./transports/Tram.js";

const transport = [new Bus(), new Car(), new Bicycle(), new Tram()]

function travelInfo(transportArray) {
    transportArray.forEach(transport => {
        transport.move()
        console.log(`зі швидкістю ${transport.speed()} км/год`)
    });
}

travelInfo(transport)