import {EGCBase} from "./EGCBase";
const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('EndGame/Kill Character')
export default class EGKillCharacter extends EGCBase
{
    _log: string = "[EGKillCharacter] Log: ";

    finish = true;

    @property(
        {
            type: [cc.Node],
            tooltip: "Drag all the node is the important body parts of your character here. Notice that, this will instantly cause the game to lose."
        }
    )
    bodyParts: cc.Node[] = [];

    dispatch(target: cc.Node, callback: Function): void
    {
        for(const ret of this.bodyParts)
        {
            if(target === ret)
            {
                this.fail = this.isFail();
                if(callback) callback();
            }
        }
    }

    isFail(): boolean
    {
        return true;
    }

    isFinish(): boolean
    {
        return true;
    }

    preException(): void
    {
        this.assert(this.bodyParts.length > 0, "The `BodyParts` must contain something.")
    }
}
