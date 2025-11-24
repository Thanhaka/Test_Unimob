import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {global_callback} from "../Callback/GlobalCallback";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHBlockSignals')
@ccclass('OEHBlockSignals')
export default class OEHBlockSignals extends ObjectEventHandler
{
    @property()
    blockWinSignal: boolean = false;
    @property()
    blockLoseSignal: boolean = false;
    @property()
    blockPreSolveSignal: boolean = false;
    @property()
    blockCustomSignal: boolean = false;

    @property(
        {
            type: [String]
        }
    )
    blockSignals: string[] = []

    init()
    {
    }

    how_i_work: string;

    EUpdate(dt: number)
    {
        this.order = 100;
    }

    mechanic(other: cc.Node)
    {
        if(this.blockWinSignal) global_callback.win.inactive();
        if(this.blockLoseSignal) global_callback.lose.inactive();
        if(this.blockCustomSignal) global_callback.custom.inactive();
        if(this.blockPreSolveSignal) global_callback.preSolve.inactive();
        for(const ret of this.blockSignals)
        {
            global_callback.getCallBack(ret).inactive();

            this.quickLog(">>>>>>>>>>>>>>>>>>>>>", global_callback.container)
        }
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
