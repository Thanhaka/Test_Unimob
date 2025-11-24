import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {AudioId} from "../Config/GameConfig";
import AudioPlayer, {AudioPlay} from "../Audio/AudioPlayer";
import {global_callback} from "../Callback/GlobalCallback";

const {ccclass, property} = cc._decorator;

@ccclass('FastAudioHelper')
class FastAudioHelper
{
    @property(
        {
            type: cc.Enum(AudioId)
        }
    )
    audioId: AudioId = AudioId.NONE;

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
    volume: number = 1;

    @property(
        {

        }
    )
    preDelay: number = 0;
}
@oeh_reg('OEHSoundFX')
@ccclass('OEHSoundFX')
export default class OEHSoundFX extends ObjectEventHandler
{
    @property(
        {
            type: [FastAudioHelper]
        }
    )
    audios: FastAudioHelper[] = [];

    @property(
        {

        }
    )
    offAllAudioAtWinSignal: boolean = false;

    @property(
        {

        }
    )
    offAllAudioAtLoseSignal: boolean = false;

    _aud: AudioPlay[] = []
    mechanic(other: cc.Node)
    {
        this.quickReg();
        for(const ret of this.audios)
        {
            cc.tween(this._grandpa)
                .delay(ret.preDelay)
                .call( () =>
                {
                    this.playAudio(ret);
                } )
                .start();
        }
    }

    _once: boolean = false;
    quickReg()
    {
        if(!this._once)
        {
            this._once = true;
            if(this.offAllAudioAtLoseSignal) global_callback.lose.quickReg(this.stopAll, this);
            if(this.offAllAudioAtWinSignal) global_callback.win.quickReg(this.stopAll, this);
        }
    }

    stopAll()
    {
        for(const ret of this._aud)
        {
            AudioPlayer.Instance.stopAudioPlay(ret);
        }
    }
    stopAudio()
    {
        this.stopAll();
    }
    playAudio(ret: FastAudioHelper)
    {
        let temp = AudioPlayer.Instance.playAudio(ret.audioId, ret.loop, ret.volume)
        if(ret.loop)
        {
            this._aud.push(temp);
        }
    }
    init()
    {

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
