import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/ActiveTargets')
export default class FCActiveTargets extends FastComponent
{
    @property( 
        {
            type: [cc.Node]
        }
    )
    targets: cc.Node[] = [];

    @property( 
        {
        }
    )
    off_on_load: boolean = false;

    protected init(): void 
    {
        if(this.off_on_load)
        {
            for(const ret of this.targets)
            {
                ret.active = false;
            }
        }
    }

    protected mechanic() 
    {
        for(const ret of this.targets) 
        {
            ret.active = true;
        }
    }

    preException(): void 
    {
    }

}
