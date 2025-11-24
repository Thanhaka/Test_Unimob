import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {global_callback} from "../Callback/GlobalCallback";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHCustomSignal')
@ccclass('OEHCustomSignal')
export default class OEHCustomSignal extends ObjectEventHandler
{
    init()
    {

    }
    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node) {
        global_callback.custom.invoke(other);
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
