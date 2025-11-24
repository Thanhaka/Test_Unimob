import { Console } from "console";
import {CallbackManager} from "../../Callback/CallbackManager";
import {global_callback} from "../../Callback/GlobalCallback";
import {e_gfm_reg} from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";


const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTCallAPI')
export default class EXTCallAPI extends EXTObject
{
    _descripton: string = "Increase the call num of the `CallNumber` Condition with the given id.";
    @property(
        {
            type: cc.Integer,
            min: 1
        }
    )
    amount: number = 1;

    @property()
    id: string = "";

    protected _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        const v = global_callback.getCallBack(this.id) as CallbackManager;
        action.call(() => { v.invoke(this.amount);
        console.log(v);
         });
        return action;
    }
}
