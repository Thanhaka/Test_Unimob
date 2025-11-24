import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Animation/Fast Animation')
export default class FCFastAnim extends FastComponent 
{
    @property(
        {
            type: cc.Animation
        }
    )
    anim: cc.Animation = null;

    protected mechanic() 
    {
        this.anim.play();
    }
    preException(): void {
    }

    protected start(): void 
    {
        super.start();
        if(!this.anim) this.anim = this.getComponent(cc.Animation);
    }


}
