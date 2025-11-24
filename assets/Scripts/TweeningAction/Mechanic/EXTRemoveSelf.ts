import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTRemoveSelf')
export default class EXTRemoveSelf extends EXTObject
{
    _descripton: string = "Self Destroy";

    @property({visible() {return false;}, override: true})
    duration: number = 0;

    @property({visible() {return false;}})
    target: number = 0;

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        return action.removeSelf();
    }
}
