import { global_callback } from "../../Callback/GlobalCallback";
import { e_gfm_reg } from "../../Support/Decorators";
import { SignalType } from "../Conditions/TACCustomSignalIds";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTInvokeSignalWithId')
export class EXTInvokeSignalWithId extends EXTObject
{
    _descripton: string = "Invoke a signal with a given id.";
    
    @property(
        {
            type: cc.Enum(SignalType)
        }
    )
    type: SignalType = SignalType.CUSTOM;

    @property(
        {
            tooltip: "The Target signal. Make sure you select type down right id.",
            visible() {return this.type === SignalType.CUSTOM}
        }
    )
    target: string = "";

    @property(
        {
            override: true,
            visible() {return false;}
        }
    )
    duration: number = 0;

    _gen(action: cc.Tween): cc.Tween
    {
        switch(this.type)
        {
            case SignalType.WIN:
                action.call( () =>
                {
                    global_callback.win.invoke();
                })
                return action;
            case SignalType.LOSE:
                action.call( () =>
                {
                    global_callback.lose.invoke();
                })
                return action;
            case SignalType.CUSTOM:
                action.call( 
                    () => 
                    {
                        if(!global_callback.quickInvokeAtId(this.target))
                        {
                            this.log("There is no signal to invoke with id: ", this.target);
                        }
                    }
                )
                return action;
        }
        
    }
    
}