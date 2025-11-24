import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Move By')
export default class FCMoveBy extends FastComponent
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
        cc.tween(this.node).by(this.duration, {position: cc.v3(this.target)}).start();
    }


    preException(): void {
    }

}
