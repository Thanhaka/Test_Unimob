import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {AudioId} from "../Config/GameConfig";
import AudioPlayer, {AudioPlay} from "../Audio/AudioPlayer";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHMusic')
@ccclass('OEHMusic')
export default class OEHMusic extends ObjectEventHandler
{
    @property(
        {
            type: cc.Enum(AudioId)
        }
    )
    id: AudioId = AudioId.NONE;

    @property(
        {

        }
    )
    loop: boolean = false;
    @property(
        {
            min: 0,
            max: 1
        }
    )
    vol: number = 1;

    @property(
        {
            min: 0,
            visible() {return this.loop}
        }
    )
    delayEachLoop: number = 0;

    _audioTemp: AudioPlay = null;
    _audioLength: number = 0;
    mechanic(other: cc.Node)
    {
        if(!CC_EDITOR)
        {
            this._audioTemp = AudioPlayer.Instance.playAudio(this.id, false, this.vol)
            this._audioLength = cc.audioEngine.getDuration(this._audioTemp.audioId);
            if(this.loop) this._parent.schedule(this.playAudio, this._audioLength + this.delayEachLoop);
        }
    }

    playAudio()
    {
        this._audioTemp = AudioPlayer.Instance.playAudio(this.id, false, this.vol)
    }

    stopAudio()
    {
        AudioPlayer.Instance.stopAudioPlay(this._audioTemp);
        this._parent.unschedule(this.playAudio);
    }
    init() {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }


    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
