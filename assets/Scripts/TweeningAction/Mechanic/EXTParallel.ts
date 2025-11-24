import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import EXTEditor from "../Core/Editor/EXTEditor";
import { TAEditorMode } from "../Core/Editor/TAEditorMode";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTParallel')
export default class EXTParallel extends EXTObject 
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
            type: [EXTEditor]
        }
    )
    tween: [EXTEditor] = [new EXTEditor()];

    _descripton: string = "Add a parallel action.";
    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let pr: cc.Tween<any>[] = [];
        let node = game_support.getTargetFromTween(action);
        for(const ret of this.tween)
        {
            let ac = ret.convert_list_to_action();
            let ta = cc.tween(node);

            for(const temp of ac)
            {
                ta = temp.gen(ta);
            }

            pr.push(ta);
        }

        let ret = pr[0];
        pr.splice(0, 1);
        action.parallel(ret, ...pr)

        return action;
    }

    e_update(dt: number): void 
    {
        this.tween.forEach(value => {value.updater(dt)})
    }
}
