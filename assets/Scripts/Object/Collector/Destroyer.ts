import {ExpertComponent} from "../../Component/ExpertComponent";
import EndGameChecker from "../../EndGame/Core/EndGameChecker";
import {AudioId} from "../../Config/GameConfig";
import AudioPlayer from "../../Audio/AudioPlayer";
import EventHandler = cc.Component.EventHandler;

const {ccclass, property} = cc._decorator;

@ccclass
export default class Destroyer extends ExpertComponent
{
    @property(
        {
            type: [String]
        }
    )
    targets: string[] = []

    @property(
        {

        }
    )
    remove: boolean = false;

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

    preException(): void {
    }

    onCollisionEnter(other, self)
    {
        for(const ret of this.targets)
        {
            if(other.node.group === ret)
            {
                EndGameChecker.getInstance().destroyItemDispatch();
                if(this.remove) other.node.removeFromParent(true);
                this.emitEvent()
                return;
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
