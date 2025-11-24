import {game_constant} from "../../Config/GameConstant";
import Pow = sp.spine.Pow;

const {ccclass, property} = cc._decorator;


@ccclass('OEHTriggerConditions')
export default class OEHTriggerConditions
{
    @property(
        {
            type: [String],
            tooltip: "Enter the target group's name of the node which must contain at least one collision."
        }
    )
    groups: string[] = [];

    @property(
        {
            type: [cc.Node],
            tooltip: "Drag the target node which must contain at least one collision."
        }
    )
    nodes: cc.Node[] = [];

    @property(
        {
            min: 1,
            type: cc.Integer,
            visible()
            {
                return this.groups.length > 0 || this.nodes.length > 0;
            },
            tooltip: "After colliding with these target {node and group} with the certain times will trigger the Preview-Container."
        }
    )
    collideNum: number = 1;

    @property(
        {
            tooltip: "Execute the Preview-Container at `win-signal`."
        }
    )
    runAtWinSignal: boolean = false;

    @property(
        {
            tooltip: "Execute the Preview-Container at `fail-signal`."
        }
    )
    runAtLoseSignal: boolean = false;

    @property(
        {
            type: [String],
            tooltip: "Execute the Preview-Container at `fail-signal`. You can also use the `OEHCustomSignalWithIDs` to invoke the custom signal."
        }
    )
    customSignalId: string[] = []

    _valid: boolean = false;
    _collided: number = 0;

    onCollisionEnter(other, self)
    {
        for(const ret of this.groups)
        {
            if(other.node.group === ret)
            {
                this._collided++;
                this.autoValid();
                return;
            }
        }

        for(const ret of this.nodes)
        {
            if(other.node === ret)
            {
                this._collided++;
                this.autoValid();
                return;
            }
        }
    }

    private autoValid()
    {
        if(this._collided >= this.collideNum)
        {
            this._valid = true;
            this._collided = 0;
        }
    }

    public valid()
    {
        if(this._valid)
        {
            this._valid = false;
            return true;
        }
        return false;
    }

}
