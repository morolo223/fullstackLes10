import Transport from "./transport.js";

export default class Bicycle extends Transport{
    move(){
        console.log('Велосипед їде по велодорожці')

        
    }
    speed(){
            return 20
        }
}