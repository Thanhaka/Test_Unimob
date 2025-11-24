import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {global_callback} from "../Callback/GlobalCallback";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHSmartLabel')
@ccclass('OEHSmartLabel')
export default class OEHSmartLabel extends ObjectEventHandler
{
    @property(
        {
            type: cc.Label
        }
    )
    label: cc.Label = null;

    @property(
        {
        }
    )
    suffix: string = "";

    @property(
        {

        }
    )
    jump: number = 0;

    _number: number = 0;

    reverse: boolean = false;
    pause: boolean = false;

    @property()
    delayInPause: number = 0;
    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        if(!this.pause) this._number += this.jump;


    }

    onEnter()
    {
        global_callback.lose.quickReg(() =>
        {
            cc.tween(this._grandpa).delay(this.delayInPause).call( ()=>{this.reverse = true}).start()
        }, this)
    }

    preException(): void {
    }

    updater(dt: number)
    {
        if(this._number >= 100) this._number = 100;
        this.label.string = String(Math.round(this._number)) + this.suffix;
        if(this.reverse)
        {
            this.pause = true;
            if(this._number > 0) this._number--;
        }
        if(this._number < 0) this._number = 0;
    }
}
