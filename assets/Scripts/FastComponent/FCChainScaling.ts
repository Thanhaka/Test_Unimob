import { FastComponent } from "../Component/FastComponent";
import { ByTo } from "../ObjectEventHandler/OEHChainMoving";
import { OEHChainHelper } from "../ObjectEventHandler/OEHChainScaling";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Chain Scaling')
export default class FCChainScaling extends FastComponent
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
                    this._action.by(ret.duration, {scale: ret.target})
                    break;

                case ByTo.TO:
                    this._action.to(ret.duration, {scale: ret.target})
                    break;
            }
        }
    }


}
