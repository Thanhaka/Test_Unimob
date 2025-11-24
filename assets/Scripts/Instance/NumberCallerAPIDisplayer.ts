import {NumericCallerHelper} from "../Component/ExtendObjects";
import {NummericCallerPooling} from "../TweeningAction/Conditions/NumberCallPooling";

const {ccclass, property} = cc._decorator;

@ccclass
export class NumberCallerAPIDisplayer extends cc.Component 
{
    @property()
    id: string = ""

    @property(cc.Label)
    lab!: cc.Label;

    @property()
    suffix: string = ""

    @property()
    lock_at_100: boolean = true;

    _numeric_caller_!: NumericCallerHelper;

    protected onLoad(): void 
    {
        this._numeric_caller_ = NummericCallerPooling.instance().get(this.id)
        if(!this._numeric_caller_)
        {
            console.warn("No numeric caller registered with id " + this.id);
            this.destroy();
            return;
        }

        if(!this.lab)
        {
            console.warn("The label to display is undefined.")
            this.destroy();
            return;
        }
    }

    protected update(dt: number): void 
    {
        this.lab.string = Math.round(this._numeric_caller_.percent_once * 100) + this.suffix;
    }
}
