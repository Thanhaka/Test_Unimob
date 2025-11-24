import { FastComponent } from "../Component/FastComponent";
import { ByTo, OEHChainMovingHelper } from "../ObjectEventHandler/OEHChainMoving";

const {ccclass, property, menu} = cc._decorator;

@ccclass()
@menu('Fast Component/Common/ChainMoving')
export default class FCChainMoving extends FastComponent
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
            type: [OEHChainMovingHelper]
        }
    )
    actions: OEHChainMovingHelper[] = []

    _action: cc.Tween = null;

    init()
    {
        this._action = cc.tween(this.node);
        for(const ret of this.actions)
        {
            if(ret.type === ByTo.BY)
            {
                this._action.by(ret.duration, {position: cc.v2(ret.target)})
            }
            else
            {
                this._action.to(ret.duration, {position: cc.v2(ret.target)})
            }
        }
    }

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

    preException(): void {
    }

}
