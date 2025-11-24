import {FastComponent} from "../Component/FastComponent";
import EndGameChecker from "../EndGame/Core/EndGameChecker";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/EndGame-Checker-API/Fail Dispatch')
export default class FCFailDispatch extends FastComponent
{
    protected mechanic()
    {
        EndGameChecker.getInstance().invokeFail();
    }

    preException(): void {
    }
}
