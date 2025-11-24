import { ExpertComponent } from "../../Component/ExpertComponent";
import EndGameChecker from "../../EndGame/Core/EndGameChecker";

const {ccclass, property} = cc._decorator;

@ccclass
export default class CollectObject extends ExpertComponent 
{
    _once: boolean = false;

    preException(): void 
    {

    }

    protected onDisable(): void 
    {
        if(this._once) return;
        this.execute();
    }

    protected onDestroy(): void 
    {
        if(this._once) return;
        this.execute();
    }

    execute()
    {
        EndGameChecker.getInstance().destroyItemDispatch()
        this._once = true;
    }

}
