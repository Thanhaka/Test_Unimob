import { ExpertComponent } from "../Component/ExpertComponent";
import { FastComponent } from "../Component/FastComponent";
import { supporter } from "../Support/Support";
import SmartAudio from "./SmartAudio";

const {ccclass, property, executeInEditMode} = cc._decorator;

@ccclass
@executeInEditMode
export default class SmartAudioPlayer extends FastComponent
{
    @property( 
        {
            type: [String],
            readonly: true,
            tooltip: "The list of audio name you can select."
        }
    )
    ids: string[] = [];

    @property(
        {
            displayName: "────────────",
            readonly: true,
            tooltip: "JUST A LINE SEPARATE THE LIST AND YOUR TYPING BOX."
        }
    )
    NULL: string = "──────────────────────────────────────────────────────────────────────────────────────────────────────";

    @property(
        {
            tooltip: "Select your `SmartAudioObject`.",
        }
    )
    select_id: string = "";

    @property(
        {
            visible() {return !!this.msg}
            ,readonly: true,
            tooltip: "Something might be wrong. Read it carefully!!"
        }
    )
    msg: string = "";

    @property(
        {
            min: 0,
            visible() 
            {
                return (!this.msg && !!this.select_id)
            },
            tooltip: "The volume of the audio will be played."
        }
    )
    volume: number = 1;

    @property( 
        {
            visible() 
            {
                return (!this.msg && !!this.select_id)
            },
            tooltip: "Mark if you want to looping this audio."
        }
    )
    loop: boolean = false;

    @property(
        {
            min: 0,
            visible() 
            {
                if(!(!this.msg && !!this.select_id)) return false;
                return this.loop;
            },
            tooltip: "The amount of time will be delayed each loop."
            
        }
    )
    delay_each_loop: number = 0;

    @property(
        {
            readonly: true,
            visible(){return true;}
        }
    )
    so: SmartAudio = null;

    preException(): void 
    {

    }

    protected mechanic() 
    {
        let audio = this.play_audio();
        if(this.loop)
        {
            this.schedule(this.play_audio, this.delay_each_loop + audio.get_length);
        }
    }

    init()
    {
        this.so = SmartAudio.getInstance();        
    }

    play_audio()
    {
        return SmartAudio.getInstance().play_target_audio(this.select_id, this.volume, false);
    }

    protected updater(dt: number): void 
    {
        this.update_ids();        
        this.update_msg();
    }

    update_ids()
    {
        let i: string[] = [];
        if(this.so)
        {
            this.so.audios.forEach((value, index, array) =>
            {
                i.push(value.name)
            })
        }
        else
        {
            this.so = SmartAudio.getInstance();
        }

        this.ids = i;

        if(this.select_id) this.ids = supporter.onlyContainChar(this.select_id, i)
    }

    update_msg()
    {
        if(!this.smart_msg(!!this.so, "The `SmartAudio` is null.")) return;
        if(!this.smart_msg(this.so.audios.length > 0, "There is no `SmartAudioObject` is binded to `SmartAudio`.")) return;
        if(!this.smart_msg(this.ids.length > 0, "There is no `SmartAudioObject` named: " + this.select_id)) return;
    }

    smart_msg(cond: boolean, msg: string): boolean
    {
        if(!cond)
        {
            this.msg = msg;
            return false;
        }
        this.msg = "";
        return true;
    }

}
