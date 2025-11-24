import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Timer')
export default class FCTimer extends FastComponent
{
    start_timer: number = 0;

    @property(
        cc.Label
    )
    label: cc.Label = null;

    protected mechanic() 
    {

    }

    preException(): void 
    {

    }

    protected pv_updater(dt: number): void 
    {
        this.start_timer += dt;   
        this.label.string = Math.ceil(this.start_timer) + "s";
    }

}
