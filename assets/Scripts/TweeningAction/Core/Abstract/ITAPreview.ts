import { VDir } from "../../../Component/ENUM";

const {ccclass, property} = cc._decorator;


@ccclass('ITAPreview')
export abstract class ITAPreview
{

    @property()
    action: any = null;

    @property(
        {
        }
    )
    remove: boolean = false;

    @property(
        {
            visible() {return this.remove;}
        }
    )
    remove_confirm: boolean = false;

    @property( 
        {
            type: cc.Enum(VDir)
        }
    )
    dir: VDir = VDir.NONE;
}