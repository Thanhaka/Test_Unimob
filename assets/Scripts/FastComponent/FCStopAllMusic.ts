
import AudioPlayer from "../Audio/AudioPlayer";
import {FastComponent} from "../Component/FastComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class FCStopAllMusic extends FastComponent 
{
    protected mechanic() 
    {
        AudioPlayer.Instance.stopAllAudio();
        AudioPlayer.Instance.stopAllEffect();
    }
    preException(): void {
    }

}
