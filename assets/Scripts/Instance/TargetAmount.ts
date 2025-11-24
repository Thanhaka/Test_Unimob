// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import TargetAmountEventPooling from "./TargetAmountEventPooling";

const {ccclass, property, requireComponent, menu} = cc._decorator;

export enum DisplayType
{
    ONLY_START,
    START_P_MAX,
    NORMALIZE,
    PERCENT
}

@ccclass
@requireComponent(cc.Label)
@menu('Instance/TargetAmount')
export default class TargetAmount extends cc.Component 
{
    @property(
        {
            type: cc.Label
        }
    )
    displayer!: cc.Label;
    @property(
        {
            type: cc.Enum(DisplayType)
        }
    )
    display_type: DisplayType = DisplayType.ONLY_START;
    
    @property()
    _start_: number = 0;
    @property({min: 0})
    set start_value(value: number)
    {
        if(value > this._max_) this._max_ = value;
        this._start_ = value;
    }
    get start_value() {return this._start_}

    @property()
    _max_: number = 0;
    @property
    get max() { return this._max_ }
    set max(value: number) 
    {
        if(value < this._start_) this._max_ = this._start_;
        else this._max_ = value;
    }

    @property()
    coin_Milestone: number = 0;

    @property(TargetAmountEventPooling)
    pooling!: TargetAmountEventPooling

    invoke_checker()
    {
        console.log(this._start_);
        
        if(this._start_ >= this.coin_Milestone) this.pooling.invoke_pass()
            else this.pooling.invoke_unpass();
    }

    add(value: number)
    {
        this._start_ += value;
        if(this._start_ > this.max) this._start_ = this.max

        switch(this.display_type)
        {
            case DisplayType.ONLY_START:
                this.displayer.string = this.start_value.toString();
                break;
            case DisplayType.NORMALIZE:
                this.displayer.string = Math.ceil(this.start_value/this._max_).toString();
                break;
            case DisplayType.START_P_MAX:
                this.displayer.string = this.start_value + " / " + this._max_;
                break;
            case DisplayType.PERCENT:
                this.displayer.string = Math.ceil(this.start_value/this._max_ * 100) + "%";
                break;
        }
    }

    ADD_API(event: any, num: string)
    {
        let v = parseFloat(num);
        this.add(v);
    }

    add_one()
    {
        this.add(1)
    }

    protected update(dt: number): void 
    {

    }
    @property()
    numberPay: number = 0;
    paymoney(event: Event, customEventData: CustomEvent){
        this._start_ -= this.numberPay;
    }
}
