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
@ccclass('OEHChainRotateHelper')
export class OEHChainRotateHelper
{
    @property(
        {
        }
    )
    target: number = 0;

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

@oeh_reg('OEHChainRotation')
@ccclass('OEHChainRotation')
export default class OEHChainRotation extends ObjectEventHandler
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
            type: [OEHChainRotateHelper]
        }
    )
    actions: OEHChainRotateHelper[] = []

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
                this._action.by(ret.duration, {angle: ret.target})
            }
            else
            {
                this._action.to(ret.duration, {angle: ret.target})
            }
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }

    how_i_work: string = "Cast a chain of `Move` action to the grandpa: ";
}
