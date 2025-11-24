import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";
import {TweeningComponentSelectionHelper} from "../TweeningComponnet";

const {ccclass, property} = cc._decorator;
@ccclass("BlockConditionHelper")
class BlockConditonHelper{
    @property(TweeningComponentSelectionHelper)
    tweening: TweeningComponentSelectionHelper = new TweeningComponentSelectionHelper();
    @property(Boolean)
    enable_block: boolean = true;
}


@e_gfm_reg(_ExtO_S_)
@ccclass('EXTBlockCondition')
export default class EXTBlockCondition extends EXTObject
{
    _descripton: string = "block a `Tweening Component` form condition";

    @property({override: true, visible() {return false;}})
    duration: number = 0;

    @property({
        type: [BlockConditonHelper],
        tooltip:"array tweening to block"
    })
    selection: BlockConditonHelper[] = [];

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(() => 
                    {
                        this.selection.forEach(
                            selected => {
                                for(const ret of selected.tweening.tw_selected) ret.block_condition(selected.enable_block);
                            }
                        )
                        
                    });
        return action;
    }
}
