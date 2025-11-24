import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {ByTo, OEHChainMovingHelper} from "./OEHChainMoving";

const {ccclass, property} = cc._decorator;

@ccclass('OEHChainOpacityHelper')
export class OEHChainOpacityHelper
{
    @property(
        {
        }
    )
    target: number = 0;

    @property(
        {
            type: cc.Enum(ByTo)
        }
    )
    type: ByTo = ByTo.BY;

    @property(
        {
            min: 0
        }
    )
    duration: number = 0;
}

@oeh_reg('OEHChainOpacity')
@ccclass('OEHChainOpacity')
export default class OEHChainOpacity extends ObjectEventHandler
{
    @property(
        {

        }
    )
    loop: boolean = false;

    @property(
        {
            type: cc.Integer,
            min: 0,
            visible() {return this.loop;}
        }
    )
    loopTime: number = 0;

    @property(
        {
            type: [OEHChainOpacityHelper]
        }
    )
    actions: OEHChainOpacityHelper[] = []

    _action: cc.Tween = null;
    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node) {
        if(this.loop)
        {
            if(this.loopTime <= 0) cc.tween(this._grandpa).repeatForever(this._action.start()).start();
            else cc.tween(this._grandpa).repeat(this.loopTime, this._action.start()).start();
        }
        else
        {
            this._action.start();
        }
    }

    onEnter()
    {
        this._action = cc.tween(this._grandpa);
        for(const ret of this.actions)
        {
            if(ret.type === ByTo.BY)
            {
                this._action.by(ret.duration, {opacity: (ret.target)})
            }
            else
            {
                this._action.to(ret.duration, {opacity: (ret.target)})
            }
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
