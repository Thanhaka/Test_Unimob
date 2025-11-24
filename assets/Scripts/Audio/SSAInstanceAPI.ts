import { ExpertComponent } from "../Component/ExpertComponent";
import { SingleSmartAudioInstance } from "./SingleSmartAudio";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SSAInstanceAPI extends ExpertComponent 
{
    @property(
        {
            type: cc.Integer
        }
    )
    id: number = 0;

    preException(): void 
    {

    }

    PLAY()
    {
        SingleSmartAudioInstance.getInstance().play(this.id);
    }

}
