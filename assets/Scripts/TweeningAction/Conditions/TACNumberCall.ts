import {NumericCallerHelper} from "../../Component/ExtendObjects";
import { e_gfm_reg } from "../../Support/Decorators";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_TAC_S_)
@ccclass('TACNumberCall')
export default class TACNumberCall extends TAConditions
{

    @property({ type: NumericCallerHelper })
    optional: NumericCallerHelper = new NumericCallerHelper();

    _descripton: string = "A condition will be invoked after reaching to the cerain amount of the caller.";

    _called_num_: number = 0;

    protected do_reset() 
    {
        this._called_num_ = 0;
        this.optional.reset();
    }

    public init() 
    {
        this.optional.init(this.call, this);
    }

    public update(dt: number) 
    {

    }

    call(amount: number = 1)
    {
        this._is_passed = this.optional.call(amount);
    }
}
