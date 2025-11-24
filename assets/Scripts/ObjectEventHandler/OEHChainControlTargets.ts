import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

export enum NodeBehavior 
{
    INACTIVE,
    ACTIVE
}

@ccclass("OEHChainControlTargetsHelper")
export class OEHChainControlTargetsHelper
{
    @property( 
        {
            type: [cc.Node]
        }
    )
    targets: cc.Node[] = [];

    @property( 
        {
            type: cc.Enum(NodeBehavior)
        }
    )
    behavior: NodeBehavior = NodeBehavior.INACTIVE;

    @property( 
        {
            min: 0
        }
    )
    pre_delay: number = 0;
}

@oeh_reg('OEHChainControlTargets')
@ccclass('OEHChainControlTargets')
export default class OEHChainControlTargets extends ObjectEventHandler
{
    @property(
        {
            type: [OEHChainControlTargetsHelper]
        }
    )
    chain: OEHChainControlTargetsHelper[] = []

    _action: cc.Tween = null;

    init()
    {

    }

    public how_i_work: string;

    onEnter() 
    {
        this._action = cc.tween(this._grandpa)
        for(const ret of this.chain)
        {
            this._action.delay(ret.pre_delay).call(() => {for(const r of ret.targets) {switch (ret.behavior) { case NodeBehavior.INACTIVE: r.active = false; break; case NodeBehavior.ACTIVE: r.active = true; break;}}})
        }
    }

    updater(dt: number) 
    {
    }

    mechanic(other: cc.Node) 
    {
        this._action.start();
    }

    EUpdate(dt: number) 
    {
    }

    preException(): void 
    {
    }
}
