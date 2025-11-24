import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHDestroyTarget')
@ccclass('OEHDestroyTarget')
export default class OEHDestroyTarget extends ObjectEventHandler
{
    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        cc.Tween.stopAllByTarget(other);
        other.stopAllActions();
        other.removeFromParent(true);
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
