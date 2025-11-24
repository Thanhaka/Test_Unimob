import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import AudioPlayer from "../Audio/AudioPlayer";

const {ccclass, property} = cc._decorator;


@oeh_reg('OEHStopMusic')
@ccclass('OEHStopMusic')
export default class OEHStopMusic extends ObjectEventHandler
{

    @property(
        {

        }
    )
    stopAllEffect: boolean = false;

    @property()
    stopAllMusic: boolean = false
    init()
    {

    }
    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node) {
        if(this.stopAllMusic) AudioPlayer.Instance.stopAllMusic()
        if(this.stopAllEffect) AudioPlayer.Instance.stopAllEffect()
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
