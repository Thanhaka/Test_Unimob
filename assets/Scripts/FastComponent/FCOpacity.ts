
import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Opacity')
export default class FCOpacity extends FastComponent
{
    @property(cc.Node)
    nodez: cc.Node = null;

    @property(
        {

        }
    )
    wake_opacity: number = 255;

    @property(
        {

        }
    )
    target: number = 255;

    @property(
        {

        }
    )
    duration: number = 0;
    init()
    {
        if(!this.nodez) this.nodez = this.node;
        this.nodez.opacity = this.wake_opacity;
    }
    protected mechanic()
    {
        cc.tween(this.nodez).to(this.duration, {opacity: this.target}).start()
    }

    preException(): void {
    }
}
