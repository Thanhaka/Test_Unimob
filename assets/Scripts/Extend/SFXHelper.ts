import AudioPlayer, { AudioPlay } from "../Audio/AudioPlayer";
import { ExpertComponent } from "../Component/ExpertComponent";
import { AudioId } from "../Config/GameConfig";

const {ccclass, property} = cc._decorator;


@ccclass('SFXHelper')
export default class SFXHelper 
{
    @property(
        {
            type: cc.Enum(AudioId)
        }
    )
    id: AudioId = AudioId.NONE;

    @property(
        {
            min: 0,

        }
    )
    volume: number = 1;

    @property(
        {

        }
    )
    is_loop: boolean = false;

    public cc_id: AudioPlay = null;

    play()
    {
        this.cc_id = AudioPlayer.Instance.playAudio(this.id, this.is_loop, this.volume);
    }

    stop()
    {
        AudioPlayer.Instance.stopAudioPlay(this.cc_id)
    }

    public static create(id: AudioId, volume: number = 1, is_loop = false): SFXHelper
    {
        let ret = new SFXHelper();
        ret.id = id;
        ret.volume = volume;
        ret.is_loop = is_loop;
        return ret;
    }
}
