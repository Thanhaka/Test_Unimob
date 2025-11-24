import { e_gfm_reg } from "../../Support/Decorators";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";

const {ccclass, property, executeInEditMode, help} = cc._decorator;

@e_gfm_reg(_TAC_S_)
@ccclass('TACAwait')
export class TACAwait extends TAConditions
{
    @property(
        {
            min: 0
        }
    )
    duration: number = 0;

    public do_reset() 
    {
        this._temp = 0;
    }

    _temp: number = 0;

    public init() 
    {
        
    }

    public update(dt: number) 
    {
        if(this._is_passed) return;
        if(this._temp >= this.duration)
        {
            this._is_passed = true;
            this._temp -= this.duration;
        }

        this._temp += dt; 
    }
    
    _descripton: string = "Invoke after a delayed time at a certain time.";

}