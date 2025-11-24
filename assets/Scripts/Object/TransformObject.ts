import { CollisionComponent } from "../Component/CollisionComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class TrasformObject extends CollisionComponent
{
    @property( 
        {
            type: cc.Prefab
        }
    )
    target: cc.Prefab = null;

    _node: cc.Node = null;

    protected init(): void 
    {
        
    }

    collide_action(other: cc.Collider) 
    {
        this._node = cc.instantiate(this.target);

        this.node.parent.addChild(this._node);
        this._node.setPosition(this.node.position);

        for(const ret of this._node.children)
        {
            ret.setPosition(cc.v3(0,0,0));
        }

        this.node.removeFromParent(true);
    }

    preException(): void 
    {

    }
}
