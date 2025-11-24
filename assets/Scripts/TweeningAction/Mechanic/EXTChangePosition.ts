import { ByTo } from "../../Component/ENUM";
import {EasingHelper} from "../../Component/ExtendObjects";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@ccclass('EXTChangePositionHelper')
export class EXTChangePositionHelper extends EasingHelper
{
    @property(
        {
            type: cc.Node
        }
    )
    value!: cc.Node  ;

    action(action: cc.Tween<any>) 
    {
        switch(this.type)
        {
            case ByTo.By:
                action.by(this.duration, {position: this.value.getPosition()}, {easing: this.easing})
                return action;
            case ByTo.To:
                action.to(this.duration, {position: this.value.getPosition()}, {easing: this.easing})
                return action;
        }
    }

}

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChangePosition')
export class EXTChangePosition extends EXTObject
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
            type: EXTChangePositionHelper,
            tooltip: "Target direction."
        }
    )
    action: EXTChangePositionHelper = new EXTChangePositionHelper();

    _gen(action: cc.Tween): cc.Tween
    {
        return this.action.action(action);
    }
}
