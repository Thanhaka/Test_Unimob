import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import EndGameChecker from "../EndGame/Core/EndGameChecker";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHFailSignal')
@ccclass('OEHFailSignal')
export default class OEHFailSignal extends ObjectEventHandler
{
    init()
    {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node) {
        EndGameChecker.getInstance().invokeFail();

    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
