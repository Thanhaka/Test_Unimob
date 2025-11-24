import { ExpertComponent } from "../Component/ExpertComponent";

const {ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
@executeInEditMode
@menu('Sync/Position')
export default class SyncPosition extends ExpertComponent
{
    @property( 
        {

        }
    )
    enable_in_editor: boolean = false;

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
        if(!CC_EDITOR || this.enable_in_editor) this.sync();
    }

    sync()
    {
        this.node.setPosition(this.node.parent.convertToNodeSpaceAR(this.target.convertToWorldSpaceAR(cc.Vec3.ZERO)));
    }
}

