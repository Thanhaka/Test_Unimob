import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Self Destroy')
export default class FCSelfDestroy extends FastComponent
{
    protected mechanic() {
        this.node.removeFromParent(true)
    }

    preException(): void {
    }
}
