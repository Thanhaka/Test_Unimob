import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChangeGroup')
export default class EXTChangeGroup extends EXTObject 
{
    @property({visible() {return false;}, override: true})
    duration: number = 0;

    _descripton: string = "Self changing the physic group.";

    @property(
        {
        }
    )
    group_target: string = "default";

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let node = game_support.getTargetFromTween(action);
        action.call( () =>
        {
            node!.group = this.group_target;
            node!.getComponent(cc.PhysicsCollider)?.apply();
        })
        return action;
    }

}
