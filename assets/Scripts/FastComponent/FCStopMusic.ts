import {FastComponent} from "../Component/FastComponent";
import FCMusic from "./FCMusic";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Audio/Stop Music')
export default class FCStopMusic extends FastComponent
{
    @property(
        {
            type: FCMusic
        }
    )
    target: FCMusic = null;

    protected mechanic()
    {
        this.target.stopAudio();
    }

    preException(): void {
    }
}
