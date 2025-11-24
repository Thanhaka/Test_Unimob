import { ActionType, ByTo } from "../../Component/ENUM";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTScaleV2')
export default class EXTScaleV2 extends EXTObject
{
    public static N_DEFAULT()
    {
        let ret = new EXTScaleV2();
        ret.type = ByTo.By;
        ret.target = cc.v2(-0.2, -0.2);
        ret.duration = 0.75;
        return ret;
    }

    public static P_DEFAULT()
    {
        let ret = new EXTScaleV2();
        ret.type = ByTo.By;
        ret.target = cc.v2(0.2, 0.2);
        ret.duration = 0.75;
        return ret;
    }

    _descripton: string = "Do scale to the target.";

    @property(
        {
            type: cc.Vec2,
            tooltip: "Target scaling."
        }
    )
    target: cc.Vec2 = cc.v2(1, 1);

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
                action.by(this.duration, {scaleX: this.target.x, scaleY: this.target.y})
                return action;
            case ByTo.To:
                action.to(this.duration, {scaleX: this.target.x, scaleY: this.target.y})
                return action;
        }
        return action;
    }
}
