import {FastComponent} from "../Component/FastComponent";
import Pow = sp.spine.Pow;
import { TouchManager } from "../Touch/TouchManager";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/BlockTouching')
export default class FCBlockTouching extends FastComponent {
    @property()
    duration: number = 0;
    protected mechanic() {
        TouchManager.instance.turnOffInDuration(this.duration)
    }

    preException(): void {
    }
}
