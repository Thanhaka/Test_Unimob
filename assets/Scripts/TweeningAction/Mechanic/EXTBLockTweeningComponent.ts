import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";
import {TweeningComponentSelectionHelper} from "../TweeningComponnet";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTBlockTweeningComponent')
export default class EXTBlockTweeningComponent extends EXTObject
{
    _descripton: string = "Stop a `TweeningComponent` action.";

    @property({override: true, visible() {return false;}})
    duration: number = 0;

    @property(TweeningComponentSelectionHelper)
    selection: TweeningComponentSelectionHelper = new TweeningComponentSelectionHelper();

    @property()
    enable_stop: boolean = true;

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(() => 
                    {
                        for(const ret of this.selection.tw_selected) ret.block(this.enable_stop);
                    });
        return action;
    }
}
