import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";

const {ccclass, property, executeInEditMode, help} = cc._decorator;

@e_gfm_reg(_TAC_S_)
@ccclass('TACStartUp')
export class TACStartUp extends TAConditions
{
    

    public do_reset() 
    {
    }

    public init() 
    {
        this._is_passed = true;
    }

    public update(dt: number) 
    {

    }



    
    _descripton: string = "Invoke instancely on load.";

}