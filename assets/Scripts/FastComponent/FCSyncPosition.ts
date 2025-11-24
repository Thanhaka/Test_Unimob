import {FastComponent} from "../Component/FastComponent";
import {supporter} from "../Support/Support";
import {game_support} from "../Support/GameSupport";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Editor/Sync Position')
export default class FCSyncPosition extends FastComponent
{
    @property(
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;

    @property()
    enable: boolean = false;

    protected mechanic()
    {
        this.enable = true;
    }

    protected updater(dt: number)
    {
        if(this.enable)
        {
            let ts = this.target.convertToWorldSpaceAR(cc.v3(0,0,0));
            this.node.setPosition(this.node.parent.convertToNodeSpaceAR(ts));
        }
    }

    preException(): void
    {
        if(this.target)
        {
            let ret = this.target.getComponent(FCSyncPosition);
            this.assert(!ret || ret.target != this.node, "The target also has the `FCSyncPosition` Component which have the target is this node. So please change your target or no need to use this Component on this node cause it already be sync.")
        }
    }


}
