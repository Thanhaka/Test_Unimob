import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChangeColor')
export class EXTChangeColor extends EXTObject
{
    _descripton: string = "Change the `color` and `opacity`. Notice that this action will use `TO` action. Keep in mind that.";

    @property(
        {
            type: cc.Color,
            tooltip: "Target color."
        }
    )
    target: cc.Color = cc.Color.WHITE;

    _gen(action: cc.Tween): cc.Tween
    {
        action.to(this.duration, {opacity: this.target.a, color: cc.color(this.target.r, this.target.g, this.target.b)})
        return action;
    }
}