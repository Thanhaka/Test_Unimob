import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Self Log')
export default class FCSelfLog extends FastComponent
{
    _log: string = "[FCSelfLog] Log: ";

    protected mechanic()
    {
        this.quickLog(">", this.node);
    }

    preException(): void {
    }
}
