import Transport from "./transport.js";

export default class Bus extends Transport{
    move(){
        console.log('Автобус їде по дорозі')

        
    }
    speed(){
            return 45
        }
}