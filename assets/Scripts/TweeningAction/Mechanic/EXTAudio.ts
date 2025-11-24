import { AudioId } from "../../Config/GameConfig";
import SFXHelper from "../../Extend/SFXHelper";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTAudio')
export default class EXTAudio extends EXTObject
{
    @property( 
        {
            type: SFXHelper
        }
    )
    sfx: SFXHelper = SFXHelper.create(AudioId.NONE);

    _descripton: string = "Run an audio.";

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () =>
        {
            this.sfx.play();
        })
        return action;
    }

}
