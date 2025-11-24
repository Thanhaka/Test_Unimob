import { ByTo } from "../../Component/ENUM";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTRotationV3')
export class EXTRotationV3 extends EXTObject
{
    _descripton: string = "Rotation for 3D Node.";
    @property(
        {
            type: cc.Vec3,
            tooltip: "Target rotation.",
        }
    )
    target: cc.Vec3 = cc.Vec3.ZERO;

    @property( 
        {
            type: cc.Enum(ByTo)
        }
    )
    type: ByTo = ByTo.By;

    _gen(action: cc.Tween): cc.Tween
    {
        switch(this.type)
        {
            case ByTo.By:
                action.by(this.duration, {eulerAngles: this.target})
                return action;
            case ByTo.To:
                action.to(this.duration, {eulerAngles: this.target})
                return action;
        
        }
    }
}