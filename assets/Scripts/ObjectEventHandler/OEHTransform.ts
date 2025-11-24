import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHTransform')
@ccclass('OEHTransform')
export default class OEHTransform extends ObjectEventHandler
{
    @property(
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;
    init()
    {
    }

    how_i_work: string;

    EUpdate(dt: number)
    {
    }

    mechanic(other: cc.Node)
    {
        this.transformMaster(this._grandpa, other);
    }

    transformMaster(self: cc.Node, target: cc.Node)
    {
        let root = self.parent;

        let transform = cc.instantiate(target);

        if(transform && root && target)
        {
            root.addChild(transform);
            transform.setPosition(self.position);
            root.removeChild(self);
            //target.removeFromParent(true);
        }
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
