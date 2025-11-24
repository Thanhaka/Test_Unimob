import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {global_callback} from "../Callback/GlobalCallback";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHCustomSignalWithID')
@ccclass('OEHCustomSignalWithID')
export default class OEHCustomSignalWithID extends ObjectEventHandler {
    @property(
        {

        }
    )
    signalId: string = "";

    init() {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node) {
        global_callback.getCallBack(this.signalId).invoke();
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }

    // update (dt) {}
}
