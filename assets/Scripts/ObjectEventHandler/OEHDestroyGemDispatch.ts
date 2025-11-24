import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import EndGameChecker from "../EndGame/Core/EndGameChecker";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHDestroyGemDispatch')
@ccclass('OEHDestroyGemDispatch')
export default class OEHDestroyGemDispatch extends ObjectEventHandler
{
    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        EndGameChecker.getInstance().destroyItemDispatch();
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
