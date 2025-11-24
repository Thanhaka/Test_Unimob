import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
//@executeInEditMode
@menu('Fast Component/Common/Lock zIndex')
export default class FCLockzIndex extends FastComponent 
{
    @property( 
        {
            type: cc.Integer
        }
    )
    zIndex: number = 1;

    @property(
        {
            tooltip: "Enable runtime in Editor."
        }
    )
    enable: boolean = false;

    @property( 
        {
            tooltip: "Enable lock zIndex in Preview mode. Notice that, this will do an update to lock the index so nothing can change this node's zIndex."
        }
    )
    lock_at_pv: boolean = false;

    protected mechanic() 
    {
        this.enable = true;
    }

    preException(): void 
    {

    }

    protected updater(dt: number): void 
    {
        if(this.enable)
        {
            this.node.zIndex = this.zIndex;
        }
    }

    protected pv_updater(dt: number): void 
    {
        if(this.lock_at_pv)    
        {
            this.node.zIndex = this.zIndex;
        }
    }


}
