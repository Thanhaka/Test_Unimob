import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {global_callback} from "../Callback/GlobalCallback";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHCustomSignalWithIDs')
@ccclass('OEHCustomSignalWithIDs')
export default class OEHCustomSignalWithIDs extends ObjectEventHandler {
    @property(
        {
            type: [String]
        }
    )
    signalId: string[] = [];

    init() {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node) {

        for(const ret of this.signalId)
        {
            global_callback.getCallBack(ret).invoke();
        }
        
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }

    // update (dt) {}
}
