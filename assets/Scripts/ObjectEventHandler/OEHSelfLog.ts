import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHSelfLog')
@ccclass('OEHSelfLog')
export default class OEHSelfLog extends ObjectEventHandler
{
    init()
    {
    }

    mechanic(other: cc.Node)
    {
        this.quickLog(">", this)
    }

    onEnter() {
    }

    preException(): void {
    }

    EUpdate(dt: number) {
    }

    updater(dt: number) {
    }

    how_i_work: string = "Self log all the information of this `Object Component`.";
}
