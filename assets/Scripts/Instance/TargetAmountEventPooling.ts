const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Instance/TargetAmountEventPooling')
export default class TargetAmountEventPooling extends cc.Component 
{
    @property([cc.Component.EventHandler])
    pass_vents: cc.Component.EventHandler[] = []

    @property([cc.Component.EventHandler])
    unpass_vents: cc.Component.EventHandler[] = []

    invoke_pass(clean: boolean = true)
    {
        for(const ret of this.pass_vents) ret.emit([ret.customEventData])
        if(clean) this.do_clean();
    }    

    invoke_unpass(clean: boolean = true)
    {
        console.log('aaaaaaaaaaaaaa');
        
        for(const ret of this.unpass_vents) ret.emit([ret.customEventData])
        if(clean) this.do_clean();
    }    

    do_clean()
    {
        this.pass_vents = []
        this.unpass_vents = []
    }
}
