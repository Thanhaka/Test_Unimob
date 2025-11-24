import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import Port from "../Playable/Port";
import help = cc._decorator.help;

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHActiveTargets')
@ccclass('OEHActiveTargets')
@help("This OEH help you to turn off those targets you want at onLoad and turn it on later.")
export default class OEHActiveTargets extends ObjectEventHandler
{
    @property(
        {
            type: [cc.Node]
        }
    )
    targets: cc.Node[] = []

    @property(
        {

        }
    )
    offTargetsOnLoad: boolean = false;

    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number)
    {
    }

    mechanic(other: cc.Node)
    {
        for(const ret of this.targets)
        {
            if(ret) ret.active = true;
        }
    }

    onEnter()
    {
        this.quickLog(this._grandpa.name)
        if(this.offTargetsOnLoad)
        {
            for(const ret of this.targets)
            {
                ret.active = false;
            }
        }
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
