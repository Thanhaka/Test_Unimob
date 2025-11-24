import { CollisionComponent } from "../Component/CollisionComponent";
import { ExpertComponent } from "../Component/ExpertComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class ApllyForceToCenter extends CollisionComponent 
{
    @property(
        {
            min: 0
        }
    )
    force: number = 10000;

    preException(): void 
    {
        
    }

    collide_action(other: cc.Collider) 
    {
        if(!other.node || !other.node.parent) return;
        let ret = other.node.convertToWorldSpaceAR(cc.Vec2.ZERO);
        let cur = this.node.convertToWorldSpaceAR(cc.Vec2.ZERO);

        let rb = other.node.getComponent(cc.RigidBody);
        if(rb)
        {
            rb.applyForceToCenter(ret.sub(cur).mulSelf(this.force), true);
        }
    }
}
