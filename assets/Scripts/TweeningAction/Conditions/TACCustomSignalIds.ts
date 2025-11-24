import { global_callback } from "../../Callback/GlobalCallback";
import { e_gfm_reg } from "../../Support/Decorators";
import {game_support} from "../../Support/GameSupport";
import {supporter} from "../../Support/Support";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";

const {ccclass, property} = cc._decorator;

export enum SignalType
{
    WIN,
    LOSE,
    BOTH,
    CUSTOM
}

@e_gfm_reg(_TAC_S_)
@ccclass('TACCustomSignalIds')
export class TACCustomSignalIds extends TAConditions
{
    @property(
        {
            type: cc.Enum(SignalType)
        }
    )
    type: SignalType = SignalType.CUSTOM;


    @property([String])
    _id_: string[] = [game_support.generateUUID("CSI")];

    @property( 
        {
            type: [String],
            visible() {return this.type === SignalType.CUSTOM}
        }
    )
    get id() {if(this.type === SignalType.CUSTOM) this.auto_gen(); return this._id_}
    set id(value) 
    {
        this._id_ = value;

    }

    auto_gen()
    {
        for(let i = 0; i < this._id_.length; i++)
        {
            if(this._id_[i].length <= 0) this._id_[i] = game_support.generateUUID("CSI")
        }
        
        this._id_ = supporter.unique_element(this._id_);
    
    }

    public do_reset() 
    {

    }

    public init() 
    {
        switch(this.type)
        {
            case SignalType.WIN:
                global_callback.win.quickReg(this.pass, this)
                return;
            case SignalType.LOSE:
                global_callback.lose.quickReg(this.pass, this)
                return;

            case SignalType.BOTH:
                global_callback.lose.quickReg(this.pass, this)
                global_callback.win.quickReg(this.pass, this)
                return;

            case SignalType.CUSTOM:
                if(this.id.length > 0)
                {
                    for(const ret of this.id)
                    {
                        global_callback.register(ret);
                    }
                    for(const ret of this.id)
                    {
                        if(!global_callback.quickRegAtId(ret, this.pass, this))
                        {
                            this.log("Global callback does not cotain any custom signal with id: " + ret)
                        }
                    }
                }
                return;
        }
        
    }

    public update(dt: number) 
    {

    }

    _descripton: string = "Invoke whenever the signal with the given ID is triggered.";
}
