import { ByTo } from "../../Component/ENUM";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTAngle')
export class EXTAngle extends EXTObject
{
    _descripton: string = "Still rotation but using `Angle` variable.";

    @property( 
        {
            tooltip: "The target roration"
        }
    )
    target: number = 0;

    @property( 
        {
            type: cc.Enum(ByTo)
        }
    )
    type: ByTo = ByTo.By;

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        switch(this.type)
        {
            case ByTo.By:
                action.by(this.duration, {angle: this.target})
                return action;
            case ByTo.To:
                action.to(this.duration, {angle: this.target})
                return action;
        }
    }
}