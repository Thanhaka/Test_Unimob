import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Inactive Target')
export default class FCInactiveTarget extends FastComponent
{
    @property(
        {
            type: [cc.Node]
        }
    )
    target: cc.Node[] = [];

    protected mechanic() 
    {
        for(let i =0; i<this.target.length; i++ ){
            this.target[i].active = false;
        }
    }
    preException(): void {
    }

}
