import { SingleSmartAudioInstance } from "../Audio/SingleSmartAudio";
import { CollisionComponent } from "../Component/CollisionComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SSACollider extends CollisionComponent 
{
    @property( 
        {
            type: cc.Integer
        }
    )
    id: number = 0;

    collide_action(other: cc.Collider) 
    {
        SingleSmartAudioInstance.getInstance().play(this.id);
    }

    preException(): void 
    {

    }

}
