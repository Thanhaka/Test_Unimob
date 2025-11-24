import {ByTo} from "./OEHChainRotation";
import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@ccclass('OEHChainV2Helper')
export class OEHChainV2Helper
{
    @property(
        {
            type: cc.Vec2
        }
    )
    target: cc.Vec2 = cc.v2(0,0);

    @property(
        {
            min: 0
        }
    )
    duration: number = 0;

    @property(
        {
            type: cc.Enum(ByTo)
        }
    )
    type: ByTo = ByTo.BY;
}
@oeh_reg('OEHChainScalingV2')
@ccclass('OEHChainScalingV2')
export default class OEHChainScalingV2 extends ObjectEventHandler
{
    @property(
        {
            type: [OEHChainV2Helper]
        }
    )
    actions: OEHChainV2Helper[] = []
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

    _action: cc.Tween = null;
    init() {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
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

    onEnter() {
        this._action = cc.tween(this._grandpa);
        for(const ret of this.actions)
        {
            if(ret.type === ByTo.BY)
            {
                this._action.by(ret.duration, {scaleX: ret.target.x, scaleY: ret.target.y})
            }
            else
            {
                this._action.to(ret.duration, {scaleX: ret.target.x, scaleY: ret.target.y})
            }
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
