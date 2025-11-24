import { ExpertComponent } from "../Component/ExpertComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Sync/Remove')
export default class SyncRemove extends ExpertComponent
{
    @property( 
        {
            min: 0
        }
    )
    delay: number = 0;

    @property(
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;

    preException(): void 
    {

    }

    protected update(dt: number): void 
    {
        if(!this.target || this.target === undefined || !this.target.activeInHierarchy)    
        {
            this.scheduleOnce(() =>
            {
                this.node.removeFromParent(true);
            }, this.delay)
        }
    }
}
