import { FastComponent } from "../Component/FastComponent";
import { oeh_reg } from "../Support/Decorators";
import GameMaster, { gm } from "../Support/GameMaster";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Camera/Off Main Camera')
export default class FCOffMainCamera extends FastComponent 
{
    preException(): void {
        
    }

    mechanic() 
    {
        gm.getCamera().node.active = false;
    }

}
