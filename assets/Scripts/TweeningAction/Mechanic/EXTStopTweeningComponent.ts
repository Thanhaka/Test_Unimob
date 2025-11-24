import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";
import  {TweeningComponentSelectionHelper} from "../TweeningComponnet";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTStopTweeningComponent')
export default class EXTStopTweeningComponent extends EXTObject
{
    _descripton: string = "Stop a `TweeningComponent` action.";

    @property({override: true, visible() {return false;}})
    duration: number = 0;

    @property(TweeningComponentSelectionHelper)
    selection: TweeningComponentSelectionHelper = new TweeningComponentSelectionHelper();

    

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(() => 
                    {
                        for(const ret of this.selection.tw_selected) ret.stop();
                    });
        return action;
    }
}
