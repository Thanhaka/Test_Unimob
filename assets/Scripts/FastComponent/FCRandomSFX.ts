import AudioPlayer from "../Audio/AudioPlayer";
import { FastComponent } from "../Component/FastComponent";
import { AudioId } from "../Config/GameConfig";
import { supporter } from "../Support/Support";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Audio/Random SFX')
export default class FCRandomSFX extends FastComponent{

    protected mechanic() {
        const i = supporter.RandomInt(0, this.arraySFX.length -1);
        AudioPlayer.Instance.playAudio(this.arraySFX[i], false, this.volum);
    }

    preException(): void {

    }

    @property({
        min: 0
    })
    volum: number=0.5;

    @property({
        type:[cc.Enum(AudioId)]
    })
    arraySFX: AudioId[] = [];
    
}
