import { CollisionComponent } from "../Component/CollisionComponent";
import { ExpertEventHandler } from "../Component/ExpertEventHandler";
import { AudioId } from "../Config/GameConfig";
import SFXHelper from "../Extend/SFXHelper";

const {ccclass, property} = cc._decorator;

@ccclass
export default class Bom extends CollisionComponent
{
    collide_action(other: cc.Collider) {
        this.do_explosion();
    }
    preException(): void {
    }

    init()
    {
        this.assert(this.explosion.parent === this.node, "The explosion node must be the child of this.") 
        this.explosion.active = false;
    }

    @property(
        {
            type: cc.Node
        }
    )
    explosion: cc.Node = null;

    @property( 
        {
            min: 0
        }
    )
    explosion_time: number = 0.5;

    @property(
        {
            type: SFXHelper
        }
    )
    audio: SFXHelper = SFXHelper.create(AudioId.NONE, 0.75, false);

    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    events: ExpertEventHandler[] = [];
    
    do_explosion()
    {
        this.audio.play();
        this.emit_events();
        this.node.getComponent(cc.Sprite).enabled = false;
        this.node.removeComponent(cc.RigidBody);
        this.node.removeComponent(cc.Collider);
        this.node.removeComponent(cc.PhysicsCollider);
        
        this.explosion.active = true;
        cc.tween(this.node).delay(this.explosion_time).removeSelf().start();
    }

    emit_events()
    {
        for(const ret of this.events)
        {
            ret.execute();
        }
    }
}

