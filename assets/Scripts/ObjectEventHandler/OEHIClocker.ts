import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import EndGameChecker from "../EndGame/Core/EndGameChecker";
import Pow = sp.spine.Pow;

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHIClocker')
@ccclass('OEHIClocker')
export default class OEHIClocker extends ObjectEventHandler
{
    @property(cc.Node)
    target: cc.Node = null;

    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        this.clock();
    }

    _jump: number = 0;

    clock()
    {
        this.target.angle -= 5.0;

    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
