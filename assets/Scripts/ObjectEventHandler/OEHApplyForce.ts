import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import box = cc.primitive.box;

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHApplyForce')
@ccclass('OEHApplyForce')
export default class OEHApplyForce extends ObjectEventHandler
{
    @property(
        {
            type: cc.RigidBody
        }
    )
    target: cc.RigidBody = null;

    @property(
        {
            type: cc.Vec2,
            tooltip: "The world force vector",
            visible() {return !!this.target}
        }
    )
    force: cc.Vec2 = cc.v2(0,0)

    @property(
        {
            type: cc.Vec2,
            tooltip: "The world position",
            visible() {return !!this.target}
        }
    )
    point: cc.Vec2 = cc.v2(0,0)

    @property(
        {
            tooltip: "Mark this also wake the `body`",
            visible() {return !!this.target}
        }
    )
    wake: boolean = true;

    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        this.target.applyForce(this.force, this._grandpa.parent.convertToWorldSpaceAR(cc.v2(this._grandpa.position)), this.wake)
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
