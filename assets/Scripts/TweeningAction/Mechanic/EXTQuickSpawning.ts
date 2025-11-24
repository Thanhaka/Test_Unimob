import { ExpertEventHandler } from "../../Component/ExpertEventHandler";
import { e_gfm_reg } from "../../Support/Decorators";
import {game_support} from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTQuickSpawning')
export default class EXTQuickSpawning extends EXTObject
{
    _descripton: string = "Quick spawn a prefab object.";

    @property(
        {
            type: cc.Prefab
        }
    )
    prefab!: cc.Prefab;

    @property(
        {
            type: cc.Node
        }
    )
    target_parent!: cc.Node;

    protected _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(() =>
        {
            const node = cc.instantiate(this.prefab);
            const root = game_support.getTargetFromTween(action);
            root.addChild(node);
            game_support.setNewParent(node, this.target_parent);
        })

        return action;
    }
}
