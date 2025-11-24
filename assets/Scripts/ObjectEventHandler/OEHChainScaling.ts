import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {ByTo} from "./OEHChainRotation";

const {ccclass, property} = cc._decorator;

@ccclass('OEHChainHelper')
export class OEHChainHelper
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

    static create(target: number, duration: number, type: ByTo): OEHChainHelper
    {
        let ret = new OEHChainHelper();
        ret.target = target;
        ret.duration = duration;
        ret.type = type;
        return ret;
    }

    static N_DEFAULT()
    {
        let ret = OEHChainHelper.create(-0.2, 1, ByTo.BY);
        return ret;
    }

    static P_DEFAULT()
    {
        let ret = OEHChainHelper.create(0.2, 1, ByTo.BY);
        return ret;
    }
}

@oeh_reg('OEHChainScaling')
@ccclass('OEHChainScaling')
export default class OEHChainScaling extends ObjectEventHandler
{
    @property(
        {
            type: [OEHChainHelper]
        }
    )
    actions: OEHChainHelper[] = []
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
            switch(ret.type)
            {
                case ByTo.BY:
                    this._action.by(ret.duration, {scale: ret.target})
                    break;

                case ByTo.TO:
                    this._action.to(ret.duration, {scale: ret.target})
                    break;

                case ByTo.MULTIPLE:
                    this._action.to(ret.duration, {scale: ret.target * this._grandpa.scale})
                    break;
            }
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
