import {ExpertComponent} from "../Component/ExpertComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export abstract class EGCBase extends ExpertComponent
{
    protected abstract isFinish(): boolean;
    protected abstract isFail(): boolean;
    public abstract dispatch(target: cc.Node, callback: Function): void;

    finish: boolean = false;
    fail: boolean = false;
}

