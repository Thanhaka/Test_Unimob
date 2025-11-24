import OEHBlockSignals from "./OEHBlockSignals";
import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import FCMusic from "../FastComponent/FCMusic";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHStopFCMusic')
@ccclass('OEHStopFCMusic')
export default class OEHStopFCMusic extends ObjectEventHandler
{
    init()
    {

    }

    @property(
        {
            type: FCMusic
        }
    )
    target: FCMusic = null;

    how_i_work: string;

    EUpdate(dt: number)
    {
    }

    mechanic(other: cc.Node) {
        this.target.stopAudio();
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
