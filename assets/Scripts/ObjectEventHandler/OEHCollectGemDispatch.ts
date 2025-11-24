import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import EndGameChecker from "../EndGame/Core/EndGameChecker";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHCollectGemDispatch')
@ccclass('OEHCollectGemDispatch')
export default class OEHCollectGemDispatch extends ObjectEventHandler
{
    how_i_work: string;
    init()
    {
    }

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        EndGameChecker.getInstance().collectItemDispatch(other);
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
