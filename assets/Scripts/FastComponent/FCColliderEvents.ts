import { ExpertComponent } from "../Component/ExpertComponent";
import { ExpertEventHandler } from "../Component/ExpertEventHandler";
import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass()
@menu('Fast Component/Event/Collider')
export default class FCColliderEvents extends ExpertComponent 
{
    @property(
        {
            type: [String]
        }
    )
    target_groups: string[] = []

    @property(
        {
            type: [cc.Node]
        }
    )
    target_node: cc.Node[] = [];

    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    events: ExpertEventHandler[] = []

    preException(): void {
    }

    onCollisionEnter(other, self)
    {
        for(const ret of this.target_groups)
        {
            if(other.node.group === ret)
            {
                this.emit_events();
                return;
            }
        }
        for(const ret of this.target_node)
        {
            if(other.node === ret)
            {
                this.emit_events();
                return;
            }
        }
    }

    emit_events()
    {
        for(const ret of this.events)
        {
            ret.execute()
        }
    }
}
