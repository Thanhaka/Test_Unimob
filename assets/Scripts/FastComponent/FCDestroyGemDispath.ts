import { FastComponent } from "../Component/FastComponent";
import EndGameChecker from "../EndGame/Core/EndGameChecker";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/EndGame-Checker-API/Destroy Gem')
export default class FCDestroyGemDispath extends FastComponent
{

    protected mechanic() 
    {
        EndGameChecker.getInstance().destroyItemDispatch();
    }

    preException(): void 
    {

    }

}
