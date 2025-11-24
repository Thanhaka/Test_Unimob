import { ExpertEventHandler } from "../../Component/ExpertEventHandler";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;


@e_gfm_reg(_ExtO_S_)
@ccclass('EXTCCEvents')
export default class EXTCCEvents extends EXTObject
{
    _descripton: string = "Execute array off cc.EventHandler";

    @property(
        {
            type: [cc.Component.EventHandler],
            tooltip: "Drag the node to get it event(callback) here."
        }
    )
    events: cc.Component.EventHandler[] = [];

    protected _gen(action: cc.Tween<any>): cc.Tween<any>
    {
        action.call(() =>
        {
            for (const ret of this.events) {
                console.log(ret.customEventData);
                
                ret.emit([ret.handler, ret.customEventData])
            }
        })
        return action;
    }

}
