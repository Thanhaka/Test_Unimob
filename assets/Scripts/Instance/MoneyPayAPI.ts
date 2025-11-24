import Money from "./Money";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Money/API')
export default class MoneyAPI extends cc.Component 
{
    @property(
        {
            type: Money
        }
    )
    money!: Money;

    @property(
        {
            min: 0
        }
    )
    cost: number = 0;

    @property(
        {
            type: [cc.Component.EventHandler]
        }
    )
    pay_success_events: cc.Component.EventHandler[] = []

    @property(
        {
            type: [cc.Component.EventHandler]
        }
    )
    pay_fail_events: cc.Component.EventHandler[] = []

    do_pay()
    {
        this._pay(this.cost)
    }

    _pay(cost: number)
    {
        
        if (this.money) 
        {
            console.log(this.money, this);
            if (this.money.pay(cost)) 
            {
                
                for(const ret of this.pay_success_events) ret.emit([ret.customEventData]);
            }
            else 
            {
                for(const ret of this.pay_fail_events) ret.emit([ret.customEventData]);
            }
        }
    }

    custom_pay(cost: string)
    {
        const money = parseFloat(cost)
        this._pay(money);
    }

}



