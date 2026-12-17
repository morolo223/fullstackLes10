import Transport from "./transport.js";

export default class Tram extends Transport{
    move(){
        console.log('Трамвай їде по рейках')

        
    }
    speed(){
            return 30
        }
}