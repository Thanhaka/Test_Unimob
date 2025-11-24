import SingleSmartAudio, { SingleSmartAudioInstance } from "../Audio/SingleSmartAudio";
import { CollisionComponent } from "../Component/CollisionComponent";
import { ExpertComponent } from "../Component/ExpertComponent";
import { ExpertEventHandler } from "../Component/ExpertEventHandler";
import { AudioId } from "../Config/GameConfig";
import SFXHelper from "../Extend/SFXHelper";
import { game_support } from "../Support/GameSupport";
import { supporter } from "../Support/Support";
import SyncPosition from "../Sync/SyncPosition";
import SyncRemove from "../Sync/SyncRemove";

const {ccclass, property} = cc._decorator;

@ccclass
export default class Cloner extends CollisionComponent
{
    @property(
        {
            type: cc.Prefab
        }
    )
    glow: cc.Prefab = null;

    @property(
        {
            type: cc.Prefab
        }
    )
    heat: cc.Prefab = null;

    //@property(
    //    {
    //        type: SFXHelper
    //    }
    //)
    //sfx: SFXHelper = SFXHelper.create(AudioId.BONK);

    @property(
        {
            type: cc.Integer
        }
    )
    id: number = 0;

    collide_action(other: cc.Collider) 
    {
        //if(game_support.d_gacha(10)) this.sfx.play();
        SingleSmartAudioInstance.getInstance().play(this.id);
        let h = cc.instantiate(this.heat);
        let g = cc.instantiate(this.glow);

        g.getComponent(SyncPosition).target = h;
        g.getComponent(SyncRemove).target = h;
        
        let root = this.node.parent;
        if(root)
        {
            root.addChild(g);
            root.addChild(h);
        }
        
        h.setPosition(this.node.position);

        this.node.removeFromParent(true);
    }

    preException(): void {
    }
}
