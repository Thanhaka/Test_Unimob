import {ExpertComponent} from "../Component/ExpertComponent";

const {ccclass, property, executeInEditMode, menu} = cc._decorator;

export interface IMoney
{
    _money_: number;
}

@ccclass
@executeInEditMode
@menu('Money/Money')
export default class Money extends ExpertComponent implements IMoney
{
    preException(): void {
    }
    @property({ min: 0 })
    _money_: number = 0;

    @property({ min: 0 })
    get money() {return this._money_}
    set money(value: number)
    {
        this._money_ = value;
        if(this._money_ < 0 && !this.allow_negative) this._money_ = 0;
        this._displayer_.string = Math.round(this._money_).toString();
        
        
    }


    @property({ type: cc.Label })
    _displayer_!: cc.Label;

    @property(
        {
            type: cc.Label
        }
    )
    get displayer() { return this._displayer_ }
    set displayer(value: cc.Label)
    {
        this._displayer_ = value;
        if(!value)
        {
            this._displayer_ = this.node.getComponent(cc.Label);
            if (!this._displayer_) this.auto_displayer();
        }
    }

    @property()
    allow_negative: boolean = false;

    protected onEnable(): void 
    {
        if(CC_EDITOR) 
        {
            this.auto_displayer();
        }
        else 
        {
            this.money = 0;
        }
    }

    auto_displayer()
    {
        if(!this._displayer_) this._displayer_ = this.node.addComponent(cc.Label);
    }

    ADD_API(event: Event, num: any)
    {
        
        
        const n = parseFloat(num)
        this.add(n)

        
    }

    ADD_TW_API(event: Event, customEventData: string)
    {
        const n = parseFloat(customEventData)
        this.add(n, true)
    }

    ADD_ONE_API()
    {
        this.money += 1;
    }

    add(num: number, tween: boolean = false)
    {
        if (tween) {
            const x: IMoney = {_money_: this._money_}
            

            cc.tween(x).by(.5, {_money_: num},
                {
                    progress: (s, e, c, r) => {
                        this.money = s + (e - s) * r;
                        return s + (e - s) * r;
                    }
                }).start();
        }
        else this.money += num; 
        this.scheduleOnce(()=>{
            console.log(this.money);
            
        },1);
    }

    pay(amount: number)
    {
        if(this.money < amount) 
        {
            this.warn("Does not have enough money to handle this charge !. Ref: ", this);
            return false;
        }
        
        this.add(-amount, true);
        return true;
    }
}
