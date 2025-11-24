import { game_support } from "../../Support/GameSupport";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@ccclass('EXTActiveTargetHelper')
export class EXTActiveTargetHeler
{
    @property(
        {
            min: 0
        }
    )
    pre_delay: number = 0;

    @property(
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;
}


@e_gfm_reg(_ExtO_S_)
@ccclass('EXTActiveTarget')
export default class EXTActiveTarget extends EXTObject
{

    @property(
        {
            visible() {return false},
            override: true
        }
    )
    duration: number = 0;

    _descripton: string = "Active arrays of node target.";

    @property(
        {
            type: [EXTActiveTargetHeler]
        }
    )
    target: EXTActiveTargetHeler[] = [];

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let node = game_support.getTargetFromTween(action);
        let ac = cc.tween(node);
        this.target.forEach( value => {ac.delay(value.pre_delay).call( () => {value.target.active = true;})})

        action.call( () => {ac.start()});

        return action;
    }
}
