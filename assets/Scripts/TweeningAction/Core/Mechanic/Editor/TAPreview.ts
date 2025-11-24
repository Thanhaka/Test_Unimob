import { ITAPreview } from "../../Abstract/ITAPreview";
import { EXTObject, _ExtO_F_ } from "../Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@ccclass('TAPreview')
export class TAPreview extends ITAPreview
{
    @property( 
        {
            type: EXTObject,
            tooltip: "The main action. This will be executed when the condition is met.",
            override: true
        }
    )
    action: EXTObject = null;

    public static create(id: string)
    {
        let ret = new TAPreview();
        ret.action = _ExtO_F_.create(id);
        return ret;
    }

    e_update(dt: number)
    {
        this.action.e_update(dt);
    }
}