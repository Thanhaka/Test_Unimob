import { ITAPreview } from "../../Abstract/ITAPreview";
import { TAConditions, _TAC_F_ } from "../Abstract/TAContidions";

const {ccclass, property} = cc._decorator;

@ccclass('TACPreview')
export class TACPreview extends ITAPreview
{
    @property(
        {
            type: TAConditions,
            tooltip: "The list of conditions to execute the action.",
            displayName: "Condtition",
            override: true
        }
    )
    action: TAConditions = null;

    public static create(id: string)
    {
        let ret = new TACPreview();
        ret.action = _TAC_F_.create(id);
        return ret;
    }

    e_update(dt: number)
    {
        this.action.e_update(dt);
    }

}