import { Status } from "../../Component/ENUM";
import { NodeControllerHelper } from "../../Component/ExtendObjects";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTNodeController')
export default class EXTNodeController extends EXTObject
{
    @property(
        {
            type: [NodeControllerHelper]
        }
    )
    nodes: NodeControllerHelper[] = [];

    _descripton: string = "Controller nodes.";

    protected _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () =>
        {
            this.action();
        })
        return action;
    }

    action()
    {
        for(const ret of this.nodes)
        {
            if(ret.status === Status.OFF) ret.target.active = false;
            else ret.target.active = true;
        }
    }
}
