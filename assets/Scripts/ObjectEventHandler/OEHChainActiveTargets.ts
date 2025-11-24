import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@ccclass('OEHChainActiveTargetsHelper')
export class OEHChainActiveTargetsHelper
{
    @property( 
        {
            type: [cc.Node]
        }
    )
    target: cc.Node[] = [];

    @property(
        {

        }
    )
    pre_delay: number = 0;
}

@oeh_reg('OEHChainActiveTargets')
@ccclass('OEHChainActiveTargets')
export default class OEHChainActiveTargets extends ObjectEventHandler
{
    @property(
        {
            type: [OEHChainActiveTargetsHelper]
        }
    )
    chain: OEHChainActiveTargetsHelper[] = []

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
            this._action.delay(ret.pre_delay).call(() => {for(const r of ret.target) {r.active = true;}})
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
