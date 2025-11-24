import { FastComponent } from "../Component/FastComponent";
import { ByTo } from "../ObjectEventHandler/OEHChainMoving";
import { OEHChainHelper } from "../ObjectEventHandler/OEHChainScaling";
import { OEHChainV2Helper } from "../ObjectEventHandler/OEHChainScalingV2";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/ChainScalingV2')
export default class FCChainScalingV2 extends FastComponent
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

    protected mechanic() 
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

    preException(): void 
    {
    }

    init(): void 
    {
        this._action = cc.tween(this.node);
        for(const ret of this.actions)
        {
            switch(ret.type)
            {
                case ByTo.BY:
                this._action.by(ret.duration, {scaleX: ret.target.x, scaleY: ret.target.y})
                break;
                case ByTo.TO:
                this._action.to(ret.duration, {scaleX: ret.target.x, scaleY: ret.target.y})
                break;
            }
        }
    }


}
