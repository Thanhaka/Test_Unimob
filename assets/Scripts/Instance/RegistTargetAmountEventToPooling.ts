import TargetAmountEventPooling from "./TargetAmountEventPooling";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Instance/RegistTargetAmountEventToPooling')
export default class RegistTargetAmountEventToPooling extends cc.Component 
{
    @property(TargetAmountEventPooling)
    pool!: TargetAmountEventPooling;

    @property([cc.Component.EventHandler])
    pass_vents: cc.Component.EventHandler[] = []

    @property([cc.Component.EventHandler])
    unpass_vents: cc.Component.EventHandler[] = []

    regist()
    {
        if(this.pool)
        {
            for(const ret of this.pass_vents) this.pool.pass_vents.push(ret);
            for(const ret of this.unpass_vents) this.pool.unpass_vents.push(ret);
            console.log(this.pool)
        }
    }
}

