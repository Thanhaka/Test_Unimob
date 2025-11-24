// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import {FastComponent} from "../Component/FastComponent";
import Pow = sp.spine.Pow;
import { game_support } from "../Support/GameSupport";

const {ccclass, property, menu} = cc._decorator;

@ccclass('FCSFXHelper')
class FCSFXHelper
{
    @property(
        {
            type: cc.AudioClip
        }
    )
    audios: cc.AudioClip = null
    @property()
    vol: number = 1;
    @property()
    preDelay: number = 0;

}


@ccclass
@menu('Fast Component/Audio/Fast SFX')
export default class FCSFX extends FastComponent
{

    @property(
        {
            type: [FCSFXHelper]
        }
    )
    sfx: FCSFXHelper[] = []

    @property(
        {
            min: 0,
            max: 100
        }
    )
    rate: number = 100;

    protected mechanic()
    {
        for(const ret of this.sfx)
        {
            if((this.rate >= 100 && this.rate > 0) || game_support.d_gacha(this.rate))
            {
                cc.tween(this).delay(ret.preDelay).call( () =>
                {
                    cc.audioEngine.play(ret.audios, false, ret.vol)
                })
                    .start()
            }
            
        }
    }

    preException(): void {
    }

}
