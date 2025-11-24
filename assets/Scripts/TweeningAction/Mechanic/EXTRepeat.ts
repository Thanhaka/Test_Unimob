import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import EXTEditor from "../Core/Editor/EXTEditor";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTRepeat')
export default class EXTRepeat extends EXTObject 
{
    @property(
        {
            visible() {return false},
            override: true
        }
    )
    duration: number = 0;
    @property(
        {
            type: cc.Integer,
            min: 0,
            tooltip: "The repeat time."
        }
    )
    repeat_time: number = 0;
    @property( 
        {
            type: EXTEditor
        }
    )
    mechanic: EXTEditor = new EXTEditor();

    @property(
        {
            readonly: true,
            visible() {return this.MSG;}
        }
    )
    MSG: string = "";

    _descripton: string = "Cast a repeat Tweening.";
    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let ac = this.mechanic.convert_list_to_action();
        let node = game_support.getTargetFromTween(action);
        let ta = cc.tween(node);
        ac.forEach(value => 
            {
                ta = value.gen(ta);
            })
        if(this.repeat_time > 0) action.repeat(this.repeat_time, ta);
        else action.repeatForever(ta);
        return action;
    }

    e_update(dt: number): void 
    {
        this.mechanic.updater(dt);
    }

    add_mechanic_by_id(id: string)
    {
        return this.mechanic.add_by_id(id);
    }
}
