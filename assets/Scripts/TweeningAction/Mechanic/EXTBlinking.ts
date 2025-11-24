import { BlinkType } from "../../Component/ENUM";
import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTBlinking')
export default class EXTBlinking extends EXTObject
{
    _descripton: string = "Fast Blinking";

    @property(
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;

    @property(
        {
            type: cc.Enum(BlinkType),
            tooltip: "The target to apply this `Mechanic` on. If not specified it, the target will be applied to this node which contain this `TweeningComponent`."
        }
    )
    type: BlinkType = BlinkType.SMOOTH;

    @property(
        {
            min: 1,
            type: cc.Integer,
            visible() {return this.type === BlinkType.SMOOTH;},
            tooltip: "The target opacity to fade to. Only available at `Smooth` Type."
        }
    )
    target_opacity: number = 255;

    @property(
        {
            override: true,
            tooltip: "The duration of each blink. \n - `INSTANCE` Mode: The total time to execute 1 blink. \n - `SMOOTH` Mode: The total time to execute HAFT BLink. This mode will FADE this node opacity from `0` to `TARGET OPACITY` in `DURTATION` time. Then delay `DELAY AT TRANS` time to excecute form `TARGET_OPACITY` back to `0` in `DURATION` time then continute delay in `DELAY AT TRANS` to repeat this action. \n < {0} =[DURATION]=> {TARGET-OPACITY} =[DELAY_AT_TRANS]=> {DELAY} =[DURATION]=> {0} =[DELAY_AT_TRANS]===> {REPEAT} >"
        } 
    )
    duration: number = 0.5;

    @property(
        {
            visible() {return this.type === BlinkType.SMOOTH;},
            min: 0
        } 
    )
    delay_at_trans: number = 0;

    @property(
        {
            min: 0,
            type: cc.Integer,
            tooltip: "The blinking time. `0` mean forever."
        }
    )
    times: number = 1;

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        if(!this.target) this.target = game_support.getTargetFromTween(action);

        switch(this.type)
        {
            case BlinkType.INSTANCE:
                if(this.times > 0) action.blink(this.duration, this.times)
                else action.blink(this.duration, cc.macro.REPEAT_FOREVER);
            break;

            case BlinkType.SMOOTH:
                this.target.opacity = 0;

                let _ac = cc.tween(this.target).to(this.duration, {opacity: this.target_opacity}).delay(this.delay_at_trans).to(this.duration, {opacity: 0}).delay(this.delay_at_trans);

                if(this.times > 0) action.repeat(this.times, _ac);
                else action.repeatForever(_ac);

            break;
        }

        return action;
    }
}
