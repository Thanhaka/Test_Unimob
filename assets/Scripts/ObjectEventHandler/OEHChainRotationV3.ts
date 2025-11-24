import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import OEHContainer from "./Core/OEHContainer";

const {ccclass, property} = cc._decorator;

export enum ByTo
{
    BY,
    TO,
    MULTIPLE,
}
@ccclass('OEHChainRotateV3Helper')
export class OEHChainRotateV3Helper
{
    @property(
        {
            type: cc.Vec3
        }
    )
    target: cc.Vec3 = cc.v3(0,0,0);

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

@oeh_reg('OEHChainRotationV3')
@ccclass('OEHChainRotationV3')
export default class OEHChainRotationV3 extends ObjectEventHandler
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
            type: [OEHChainRotateV3Helper]
        }
    )
    actions: OEHChainRotateV3Helper[] = []

    _action: cc.Tween = null;

    init()
    {
    }

    EUpdate(dt: number)
    {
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

    onEnter()
    {
        this._action = cc.tween(this._grandpa);
        for(const ret of this.actions)
        {
            if(ret.type === ByTo.BY)
            {
                this._action.by(ret.duration, {eulerAngles: ret.target})
            }
            else
            {
                this._action.to(ret.duration, {eulerAngles: ret.target})
            }
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }

    how_i_work: string = "Cast a chain of `Move` action to the grandpa: ";
}
