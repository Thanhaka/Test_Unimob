import {ExpertComponent} from "../../Component/ExpertComponent";
import EndGameChecker from "../../EndGame/Core/EndGameChecker";
import {AudioId, group_config} from "../../Config/GameConfig";
import AudioPlayer from "../../Audio/AudioPlayer";
import EventHandler = cc.Component.EventHandler;

const {ccclass, property} = cc._decorator;

@ccclass('CollectorCollideHelper')
export class CollectorCollideHelper
{
    @property(
        {
            type: String
        }
    )
    group: string = group_config.DEFAULT;

    @property(
        {

        }
    )
    remove_after_colliding: boolean = false;
}
@ccclass()
export default class Collector extends ExpertComponent
{
    @property(
        {
            type: [CollectorCollideHelper]
        }
    )
    targets: CollectorCollideHelper[] = []

    @property(
        {
            type: EventHandler
        }
    )
    event: EventHandler = null;

    @property(
        {

        }
    )
    once: boolean = false

    @property(
        {
            type: [CollectorCollideHelper]
        }
    )
    inactiveTargets: CollectorCollideHelper[] = []


    preException(): void
    {

    }

    _active: boolean = true;

    onCollisionEnter(other, self)
    {
        if(this._active)
        {
            for(const ret of this.targets)
            {
                if(other.node.group === ret.group)
                {
                    EndGameChecker.getInstance().collectItemDispatch(other.node);
                    if(ret.remove_after_colliding) other.node.removeFromParent(true);
                    this.emitEvent()
                    return;
                }
            }
            for(const ret of this.inactiveTargets)
            {
                if(other.node.group === ret.group)
                {
                    this._active = false;
                    return;
                }
            }
        }
    }
    _played: number = 0;
    emitEvent()
    {
        if(this.event)
        {
            if(this.once && this._played > 0) return;
            this.event.emit([]);
            this._played++;
        }

    }
}
