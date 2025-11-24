import { CollisionComponent } from "../Component/CollisionComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class TransformToCollider extends CollisionComponent 
{
    collide_action(other: cc.Collider) 
    {
        this.transformMaster(this.node, other.node)
    }

    preException(): void 
    {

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
}
