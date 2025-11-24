import { gfm_reg } from "../../../../Support/Decorators";
import { GFactoryManager } from "../../../../Support/GFactory";
import { ITAObject } from "../../Abstract/ITAObject";

const {ccclass, property} = cc._decorator;



/**
 * # THE ABSTRACT OF EXTEND OBJECT
 */
@gfm_reg()
@ccclass('EXTObject')
export abstract class EXTObject extends ITAObject
{
    @property(
        {
            tooltip: "If this `EXTObject` is not defined as active. This will be skipped in run time."
        }
    )
    active: boolean = true;

    @property( 
        {
            readonly: true,
            tooltip: "The name of the action."
        }
    )
    name: string = "";

    @property(
        {
            visible() {return this._descripton;},
            tooltip: "A short description about how this action work.",
            readonly: true
        }
    )
    abstract _descripton: string;

    @property(
        {
            min: 0,
            tooltip: "The amount of time this tween will take to execute this action."
        }
    )
    duration: number = 0;

    protected abstract _gen(action: cc.Tween): cc.Tween;
    constructor()
    {
        super();
        this.name = cc.js.getClassName(this);
    }

    e_update(dt: number)
    {

    }

    public gen(action: cc.Tween): cc.Tween
    {
        if(!this.active) return (action);
        return this._gen(action);
    }
}

export const _ExtO_S_ = "EXTObject";
export const _ExtO_F_ = GFactoryManager.getInstance().safeGetCreator<EXTObject>(_ExtO_S_);
