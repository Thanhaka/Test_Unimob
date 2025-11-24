const {ccclass, property} = cc._decorator;

@ccclass
export default class GameController extends cc.Component {

   protected onLoad(): void {
       //cc.game.canvas.width = 100;
       console.log(cc.game);
       
   }
}
