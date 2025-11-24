import { ByTo } from "../../Component/ENUM";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTzIndex')
export class EXTzIndex extends EXTObject
{
    _descripton: string = "Change the `zIndex`.";
    @property(
        {
            type: cc.Integer,
            tooltip: "Target zIndex."
        }
    )
    target: number = 0;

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
                action.by(this.duration, {zIndex: this.target})
                return action;
            case ByTo.To:
                action.to(this.duration, {zIndex: this.target})
                return action;
        }
    }
}