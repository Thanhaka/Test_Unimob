import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/zIndex')
export default class FCzIndex extends FastComponent
{
    _log: string = "[FCzIndex] Log: ";

    @property(
        {
            type: cc.Integer,
            tooltip: ""
        }
    )
    zIndex: number = 0;

    protected mechanic()
    {
        this._temp = this.node.zIndex;
        this.node.zIndex = this.zIndex;
    }

    protected executeLog()
    {
        this.quickLog("Execute! Change zIndex from: " + this._temp + " to " + this.node.zIndex + " by:", this);
    }

    preException(): void {
    }
}
