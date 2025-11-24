import { SmartAudioType } from "../Component/ENUM";
import { ExpertComponent } from "../Component/ExpertComponent";
import { supporter } from "../Support/Support";

const {ccclass, property, executeInEditMode} = cc._decorator;

@ccclass('SmartAudioObject')
export class SmartAudioObject
{
    @property(
        {
        }
    )
    name: string = "";

    @property(
        {
            type: cc.AudioClip
        }
    )
    audio_clip: cc.AudioClip = null;

    @property( 
        {
            type: cc.Enum(SmartAudioType)
        }
    )
    type: SmartAudioType = SmartAudioType.SFX;

    private id: number = 0;

    public get getId() {return this.id;}

    play(volume: number, loop: boolean)
    {
        supporter.Assert(!!this.audio_clip, "[Smart Audio Object] Error: Audio clip cannot be null!!", false);
        this.id = cc.audioEngine.play(this.audio_clip, loop, volume);
        return this.id;
    }

    stop()
    {
        cc.audioEngine.stop(this.id);
    }

    get get_length()
    {
        return this.audio_clip.duration;
    }
}

@ccclass
@executeInEditMode
export default class SmartAudio extends ExpertComponent 
{
    @property( 
        {
            type: [SmartAudioObject]
        }
    )
    audios: SmartAudioObject[] = [];

    preException(): void 
    {

    }

    private static instance: SmartAudio = null;
    public static getInstance(): SmartAudio
    {
        //if(!SmartAudio.instance) SmartAudio.instance = new SmartAudio();
        return SmartAudio.instance;
    }

    protected init(): void 
    {
        SmartAudio.instance = this;
    }
    
    //protected update(dt: number): void 
    //{
    //    if(CC_EDITOR)
    //    {
    //        if(!SmartAudio.instance)
    //        {
    //            SmartAudio.instance = this;
    //        }
    //    }
    //}

    protected start(): void 
    {
        
    }

    stop_all_sfx()
    {
        this.stop_audio(SmartAudioType.SFX)
        this.quickLog("STOP ALL SFX!");
    }

    stop_all_music()
    {
        this.stop_audio(SmartAudioType.MUSIC)
        this.quickLog("STOP ALL MUSIC!");
    }

    stop_audio(type: SmartAudioType)
    {
        for(const ret of this.audios)
        {
            if(ret.type === type)
            {
                ret.stop();
            }
        }
    }

    play_target_audio(name: string, volume: number, loop: boolean)
    {
        let audio = this.audios.find((value: SmartAudioObject, index: number, obj: SmartAudioObject[]) => 
        {
            return value.name === name;
        });
        if(!audio)
        {
            supporter.warn(this._log + "There is no `SmartAudioObject` named: " + name);
            return null;
        } 
        audio.play(volume, loop);
        this.quickLog("Successfully played `SmartAudioObject` named: " + name, audio);
        return audio;
    }

    stop_target_audio(name: string)
    {
        let audio = this.audios.find((value: SmartAudioObject, index: number, obj: SmartAudioObject[]) => 
        {
            return value.name === name;
        });
        if(audio)
        {
            audio.stop();
            this.quickLog("Successfully stopped `SmartAudioObject` named: " + name, audio);
        } 
    }

    stop_all()
    {
        for(const ret of this.audios)
        {
            ret.stop();
        }
    }

    get_sao(name: string)
    {
        return this.audios.find( (value: SmartAudioObject) =>
        {
            return value.name === name;
        });
    }

    get_audio_length(name: string)
    {
        let ret = this.get_sao(name);
        if(ret) return ret.get_length;
        return 0;
    }

    protected update(dt: number): void {
        if(CC_EDITOR)
        {
            if(!SmartAudio.instance) SmartAudio.instance = this;
        }
    }
}

