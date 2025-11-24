import { FastComponent } from "../Component/FastComponent";
import { ByTo, OEHChainRotateHelper } from "../ObjectEventHandler/OEHChainRotation";

const {ccclass, property, menu} = cc._decorator;

@ccclass()
@menu('Fast Component/Common/Angle')
export default class FCAngle extends FastComponent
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


    mechanic()
    {
        if(this.loop)
        {
            if(this.loopTime <= 0) cc.tween(this.node).repeatForever(this._action.start()).start();
            else cc.tween(this.node).repeat(this.loopTime, this._action.start()).start();
        }
        else
        {
            this._action.start();
        }
    }

    init()
    {
        this._action = cc.tween(this.node);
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

}
