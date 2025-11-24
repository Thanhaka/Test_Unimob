import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTLog')
export default class EXTLog extends EXTObject
{
    @property( 
        {

        }
    )
    log_string: string = "";

    @property( 
        {
            override: true,
            visible() {return false;}
        }
    )
    duration: number = 0;

    _descripton: string = "Execute log.";

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call ( () => {this.log("EXECUTE LOG: " + this.log_string, game_support.getTargetFromTween(action))})
        return action;
    }

}
