import { ExpertComponent } from "../Component/ExpertComponent";
import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Portal')
export default class FCPortal extends ExpertComponent 
{

    protected mechanic() 
    {

    }

    preException(): void 
    {

    }

    @property(
        {
            type: cc.Vec2
        }
    )
    target_position: cc.Vec2 = cc.v2(0,0);

    @property(
        {
            type: [cc.Node]
        }
    )
    targets: cc.Node[] = []

    @property( 
        {
            type: [String]
        }
    )
    target_groups: string[] = []

    onCollisionEnter(other, self)
    {
        let pos = this.node.convertToWorldSpaceAR(this.target_position);

        for(const ret of this.target_groups)
        {
            if (ret === other.node.group)
            {
                other.node.setPosition(other.node.parent.convertToNodeSpaceAR(pos));
                return;
            }
        }
    }



}
