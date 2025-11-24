import {FastComponent} from "../Component/FastComponent";
import {AudioId} from "../Config/GameConfig";
import AudioPlayer, {AudioPlay} from "../Audio/AudioPlayer";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Audio/Music')
export default class FCMusic extends FastComponent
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
            max: 1
        }
    )
    vol: number = 1;

    @property(
        {
            min: 0
        }
    )
    delayEachLoop: number = 0;

    @property(
        {
            type: cc.Integer,
            min:0,
            tooltip: 'number the audio replay, 0 mean replay forever'
        }
    )
    loop_timer: number = 1;

    _audioTemp: AudioPlay = null;
    _audioLength: number = 0;
    protected mechanic()
    {
        if(!CC_EDITOR)
        {
            this._audioTemp = AudioPlayer.Instance.playAudio(this.id, false, this.vol)
            this._audioLength = cc.audioEngine.getDuration(this._audioTemp.audioId);
            if (!this.loop_timer){
                this.schedule(this.playAudio, this._audioLength + this.delayEachLoop);
            } else  {
                this.schedule(this.playAudio, this._audioLength + this.delayEachLoop, this.loop_timer-2);
            }
        }
    }

    playAudio()
    {
        this._audioTemp = AudioPlayer.Instance.playAudio(this.id, false, this.vol)
    }

    stopAudio()
    {
        AudioPlayer.Instance.stopAudioPlay(this._audioTemp);
        this.unschedule(this.playAudio);
    }

    preException(): void {
    }

    MusicVolume(test ,event: string, ){
        const vol = parseFloat(event);
        if (vol){
            AudioPlayer.Instance.setAudioPlayVolume(this._audioTemp, vol);
            this.vol = vol;
        } else {
            console.log("Miss vol");
            
        }
        return;
    }
}
