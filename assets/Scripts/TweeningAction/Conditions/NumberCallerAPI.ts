import {NumericCallerHelper} from "../../Component/ExtendObjects";
import { supporter } from "../../Support/Support";
import {NummericCallerPooling} from "./NumberCallPooling";

const {ccclass, property} = cc._decorator;

enum DisplayType 
{
    CURRENT,
    CURENT_P_TOTAL,
    CURRENT_P_TOTAL_P,
}

@ccclass
export class NumberCallerAPI extends cc.Component 
{
    @property()
    id: string = '';

    @property( { type: cc.Label } )
    label!: cc.Label;

    @property( { type: cc.Enum(DisplayType) } )
    display_type: DisplayType = DisplayType.CURRENT;

    _temp_: NumericCallerHelper = null;

    protected start(): void 
    {
        this._temp_ = NummericCallerPooling.instance().get(this.id);
    }

    protected update(dt: number): void 
    {
        if(!this._temp_ || !this.label) return;
        switch(this.display_type)
        {
            case DisplayType.CURRENT:
                this.label.string = this._temp_._called_num_.toString();
                break;
            case DisplayType.CURENT_P_TOTAL:
                this.label.string = (this._temp_._called_num_ / this._temp_.target_amount).toString();
                break;
            case DisplayType.CURRENT_P_TOTAL_P:
                // this.label.string = supporter.SmartRoundingNumber((this._temp_.percent_once)*100,1).toString() + "%";
                this.label.string = Math.round(this._temp_.percent_once *100).toString() + "%";
                break;
        }
    }
}
