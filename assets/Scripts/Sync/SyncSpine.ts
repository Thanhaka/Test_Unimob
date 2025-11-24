import { ExpertComponent } from "../Component/ExpertComponent";
import { supporter } from "../Support/Support";

const {ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
@executeInEditMode
@menu('Sync/Spine')
export default class SyncSpine extends ExpertComponent
{
    preException(): void {
    }

    @property(
        {
            type: sp.Skeleton
        }
    )
    target: sp.Skeleton = null;

    @property( 
        {
            type: sp.Skeleton
        }
    )
    self: sp.Skeleton = null;

    init()
    {
        if(!this.self)
        {
            this.self = this.node.getComponent(sp.Skeleton)
        }
    }

    protected start(): void {
        this.self.setAnimation(supporter.RandomInt(0,100), this.target.animation, this.target.loop);
    }
    
    protected update(dt: number): void 
    {
        //this.self.animation = this.target.animation;   
        this.self.node.scaleX = this.target.node.scaleX;
        this.self.node.scaleY = this.target.node.scaleY;
        this.self.node.position = this.target.node.position;
        this.self.loop = this.target.loop;
    }
}
