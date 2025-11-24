import { global_callback } from "../Callback/GlobalCallback";
import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Callback/Execute With Custom Id')
export default class FCExecuteCustomEventWithIds extends FastComponent
 {
    @property(
        {
            type: [String]
        }
    )
    ids: string[] = [];

    protected mechanic() 
    {
        for(const ret of this.ids)
        {
            global_callback.getCallBack(ret).invoke();
        }
        

    }

    preException(): void 
    {

    }
}
