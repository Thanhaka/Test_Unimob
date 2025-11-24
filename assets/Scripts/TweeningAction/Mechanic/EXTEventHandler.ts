import { ExpertEventHandler } from "../../Component/ExpertEventHandler";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTEventHandler')
export default class EXTEventHandler extends EXTObject
{
    _descripton: string = "Execute array of event by using `call` tweening action.";

    @property(
        {
            visible() {return false;},
            override: true
        }
    )
    duration: number;

    @property( 
        {
            type: [ExpertEventHandler]
        }
    )
    events: ExpertEventHandler[] = [];

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () => 
        {
            for (const event of this.events)
            {
                event.execute();
            }
        })
        return action;
    }

}
