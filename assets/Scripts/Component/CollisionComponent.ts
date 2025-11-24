import { ExpertComponent } from "./ExpertComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export abstract class CollisionComponent extends ExpertComponent
{
    @property( 
        {
            type: [String]
        }
    )
    group_targets: string[] = [];

    @property(
        {
            type: [cc.Node]
        }
    )
    node_targets: cc.Node[] = [];

    onCollisionEnter(other, self)
    {
        for(const ret of this.group_targets) 
        {
            if(other.node.group === ret)
            {
                this.collide_action(other);
                return;
            }
        }

        for(const ret of this.node_targets)
        {
            if(other.node === ret)
            {
                this.collide_action(other);
                return;
            }
        }
    }

    abstract collide_action(other: cc.Collider);
}
