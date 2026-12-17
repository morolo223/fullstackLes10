import Transport from "./transport.js";

export default class Car extends Transport{
    move(){
        console.log('Автомобіль їде по дорозі')

        
    }
    speed(){
            return 60
        }
}