import { ByTo } from "../../Component/ENUM";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTResize')
export class EXTResize extends EXTObject
{
    _descripton: string = "Change content size action.";
    @property(
        {
            type: cc.Size,
            tooltip: "Target direction."
        }
    )
    target: cc.Size = cc.size(0,0);

    @property( 
        {
            type: cc.Enum(ByTo)
        }
    )
    type: ByTo = ByTo.By;

    _gen(action: cc.Tween): cc.Tween
    {
        let node = new cc.Node();
        switch(this.type)
        {
            case ByTo.By:
                action.by(this.duration, {width: this.target.width, height: this.target.height})
                return action;
            case ByTo.To:
                action.to(this.duration, {width: this.target.width, height: this.target.height})
                return action;
        }
    }
}