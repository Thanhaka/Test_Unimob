import { ExpertComponent } from "../Component/ExpertComponent";
import { AudioId } from "../Config/GameConfig";
import { supporter } from "../Support/Support";
import AudioPlayer, { AudioPlay } from "./AudioPlayer";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SingleSmartAudio extends ExpertComponent
{
    @property(
        {
            type: cc.Integer
        }
    )
    id: number = 0;

    @property(
        {
            type: cc.Enum(AudioId)
        }
    )
    a_id: AudioId = AudioId.NONE;

    @property( 
        {

        }
    )
    vol: number = 1;

    _audio_player: AudioPlay = null;
    _start_time: number = 0;
    _durations: number = 0;

    preException(): void 
    {

    }

    play()
    {
        this._audio_player = AudioPlayer.Instance.playAudio(this.a_id, false, this.vol);
        this._start_time = Date.now();
        this._durations = cc.audioEngine.getDuration(this._audio_player.audioId);
    }

    isPlaying()
    {
        let current = Date.now();
        return !((current - this._start_time)/1000 >= this._durations)
    }

    onLoad()
    {
        SingleSmartAudioInstance.getInstance().register(this);
    }

    renew(id: number)
    {
        this.id = id;
        return this;
    }
}

@ccclass('SingleSmartAudioInstance')
export class SingleSmartAudioInstance
{
    _arr: SingleSmartAudio[] = []
    private static instance: SingleSmartAudioInstance = null;

    public static getInstance(): SingleSmartAudioInstance
    {
        if(!SingleSmartAudioInstance.instance) 
        {
            let ret = new SingleSmartAudioInstance();
            if(ret) SingleSmartAudioInstance.instance = ret;
        }
        return SingleSmartAudioInstance.instance;
    }

    register(ssa: SingleSmartAudio)
    {
        let ret = this._arr.find( ret => {return ret.id === ssa.id}) 
        if(ret)
        {
            supporter.warn("[SingleSmartAudioInstance] Error: The `SingleSmartAudio` is already registered with the id: " + ssa.id + ". Auto registerd with the id = " + ssa.id + " + 1.");
            this.register(ssa.renew(ssa.id + 1));
            return;
        }
        this._arr.push(ssa);
    }

    play(id: number)
    {
        let i_id = Math.round(id);

        let ret = this._arr.find( ret => {return ret.id === i_id});
        if(ret && !ret.isPlaying())
        {
            supporter.log("[SingleSmartAudioInstance] Log: Success play audio at id: " + id)
            ret.play(); 
        }
    }

}
