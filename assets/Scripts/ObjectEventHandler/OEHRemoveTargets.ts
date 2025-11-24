import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHRemoveTargets')
@ccclass('OEHRemoveTargets')
export default class OEHRemoveTargets extends ObjectEventHandler
{
    @property(
        {
            type: [cc.Node]
        }
    )
    targets: cc.Node[] = []

    init()
    {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        for(const ret of this.targets)
        {
            ret.removeFromParent(true);
        }
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
