import { ByTo } from "../../Component/ENUM";
import {EasingHelper} from "../../Component/ExtendObjects";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@ccclass('EXTMovingHelper')
export class EXTMovingHelper extends EasingHelper
{
    @property(
        {
            type: cc.Vec3
        }
    )
    value: cc.Vec3 = cc.v3(0);

    action(action: cc.Tween<any>) 
    {
        switch(this.type)
        {
            case ByTo.By:
                action.by(this.duration, {position: this.value}, {easing: this.easing})
                return action;
            case ByTo.To:
                action.to(this.duration, {position: this.value}, {easing: this.easing})
                return action;
        }
    }

}

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTMoving')
export class EXTMoving extends EXTObject
{
    _descripton: string = "Move action";
    @property(
        {
            override: true,
             visible() {return false;}
        }
    )
    duration: number = 0;
    @property(
        {
            type: EXTMovingHelper,
            tooltip: "Target direction."
        }
    )
    action: EXTMovingHelper = new EXTMovingHelper();

    _gen(action: cc.Tween): cc.Tween
    {
        return this.action.action(action);
    }
}
