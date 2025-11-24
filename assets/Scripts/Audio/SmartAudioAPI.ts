import { ExpertComponent } from "../Component/ExpertComponent";
import SmartAudio from "./SmartAudio";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SmartAudioAPI extends ExpertComponent 
{
    preException(): void 
    {
    }

    STOP_ALL_MUSIC()
    {
        SmartAudio.getInstance().stop_all_music();
    }

    STOP_ALL_SFX()
    {
        SmartAudio.getInstance().stop_all_sfx();
    }

    STOP_ALL()
    {
        SmartAudio.getInstance().stop_all();
    }

    STOP_TARGET_AUDIO(obj: any, name: string)
    {
        SmartAudio.getInstance().stop_target_audio(name);
    }
}
