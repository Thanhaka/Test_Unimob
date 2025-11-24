import { game_support } from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";
import { EXTActiveTargetHeler } from "./EXTActiveTargets";
import { e_gfm_reg } from "../../Support/Decorators";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTDestroyTargets')
export default class EXTDestroyTargets extends EXTObject
{
    @property(
        {
            visible() {return false},
            override: true
        }
    )
    duration: number = 0;

    @property(
        {
            type: [EXTActiveTargetHeler]
        }
    )
    target: EXTActiveTargetHeler[] = [];

    _descripton: string = "Do Destroy Targets.";

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let node = game_support.getTargetFromTween(action);
        let ac = cc.tween(node);
        this.target.forEach( value => {ac.delay(value.pre_delay).call( () => {value.target.removeFromParent(true)})})

        action.call( () => {ac.start()});

        return action;

    }
}
    