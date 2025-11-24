import Money from "./Money";

const {ccclass, property} = cc._decorator;

@ccclass
export default class MoneyUI extends cc.Component 
{
    @property(Money)
    money!: Money;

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

    auto_displayer()
    {
        if(!this._displayer_) this._displayer_ = this.node.addComponent(cc.Label);
    }

}
