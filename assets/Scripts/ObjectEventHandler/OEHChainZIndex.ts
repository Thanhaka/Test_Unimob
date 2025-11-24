import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {ByTo, OEHChainMovingHelper} from "./OEHChainMoving";

const {ccclass, property} = cc._decorator;

@ccclass('OEHChainZIndexHelper')
class OEHChainZIndexHelper
{
    @property(
        {
            type: cc.Integer
        }
    )
    target: number = 0;

    @property(
        {
            min: 0
        }
    )
    predelay: number = 0;
}

@oeh_reg('OEHChainZIndex')
@ccclass('OEHChainZIndex')
export default class OEHChainZIndex extends ObjectEventHandler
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
            type: [OEHChainZIndexHelper]
        }
    )
    actions: OEHChainZIndexHelper[] = []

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
            this._action.delay(ret.predelay).call( () => {this._grandpa.zIndex = ret.target})
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
