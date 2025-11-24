import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTDelayX')
export class EXTDelayX extends EXTObject
{
    _descripton: string = "The delay action in a certain amount of time.";

    @property( 
        {
            type: cc.Integer,
            tooltip: "THIS IS NONE SENSE VARIABLE."
        }
    )
    target: number = 0;

    @property(
        {
            override: true,
            min: 0
        }
    )
    duration: number = 0


    _gen(action: cc.Tween): cc.Tween
    {
        action.delay(this.duration)
        return action;
    }
}