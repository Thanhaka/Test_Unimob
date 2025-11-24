import {FastComponent} from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Code it yourself')
export default class FCCodeItYourSelf extends FastComponent
{
    @property(
        {

        }
    )
    code: string = "";

    protected mechanic()
    {
        eval(this.code)
    }
    preException(): void {
    }

}
