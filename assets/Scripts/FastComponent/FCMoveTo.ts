import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Move To')
export default class FCMoveTo extends FastComponent
{
    @property(
        {
            type: cc.Vec2
        }
    )
    target: cc.Vec2 = cc.v2(0,0);

    @property(
        {
            min: 0,

        }
    )
    duration: number = 0;

    protected mechanic()
    {
        cc.tween(this.node).to(this.duration, {position: cc.v3(this.target)}).start();
    }


    preException(): void {
    }

}
