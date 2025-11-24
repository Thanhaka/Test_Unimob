import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChangeTarget')
export class EXTChangeTarget extends EXTObject
{
    _descripton: string = "Change target of this action.";

    @property( 
        {
            type: cc.Node,
        }
    )
    target: cc.Node = null;

    _gen(action: cc.Tween): cc.Tween
    {
        action.target(this.target)
        return action;
    }
}