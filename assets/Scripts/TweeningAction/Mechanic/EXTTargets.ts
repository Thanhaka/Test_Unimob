import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTTargets')
export class EXTTargets extends EXTObject
{
    _descripton: string = "Add targets ..";

    @property( 
        {
            type: [cc.Node],
        }
    )
    target: cc.Node[] = [];

    _gen(action: cc.Tween): cc.Tween
    {
        return action;
    }
}