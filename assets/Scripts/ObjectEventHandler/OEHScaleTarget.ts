import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHScaleTarget')
@ccclass('OEHScaleTarget')
export default class OEHScaleTarget extends ObjectEventHandler
{
    @property(
        {
            type: cc.Vec2
        }
    )
    target: cc.Vec2 = cc.v2(0,0);
    @property(
        {
            min: 0
        }
    )
    duration: number = 1;

    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        cc.tween(other).to(this.duration, {scaleX: this.target.x, scaleY: this.target.y}).start()
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }

}
