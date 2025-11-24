import { ExpertComponent } from "../Component/ExpertComponent";
import { ExpertEventHandler } from "../Component/ExpertEventHandler";

const {ccclass, property} = cc._decorator;

@ccclass('DestroyTargetHelper')
export class DestroyTargetsHelper
{
    @property( 
        {
            type: [cc.Node]
        }
    )
    targets: cc.Node[] = [];

    @property(
        {
            type: [String]
        }
    )
    groups: string[] = [];

    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    events: ExpertEventHandler[] = [];

    emit_events()
    {
        for(const ret of this.events)
        {
            ret.execute();
        }
    }
}

@ccclass
export default class DestroyTargets extends ExpertComponent
{
    preException(): void 
    {
    }

    @property( 
        {
            type: [DestroyTargetsHelper]
        }
    )
    dth: DestroyTargetsHelper[] = [];
    

    onCollisionEnter(other, self)
    {
        for(const ret of this.dth) 
        {
            let skip: boolean = false;
            for(const temp of ret.groups)
            {
                if(temp === other.node.group)
                {
                    ret.emit_events();
                    other.node.removeFromParent(true);
                    this.quickLog("Successfully destroyed target node with group: " + other.node.group)
                    skip = true;
                    return;
                }
            }

            if(skip) return;

            for(const temp of ret.targets) 
            {
                if(temp === other.node)
                {
                    ret.emit_events();
                    other.node.removeFromParent(true);
                    this.quickLog("Successfully destroyed target node: " + temp)
                    return;
                }
            }
        }

    }
}