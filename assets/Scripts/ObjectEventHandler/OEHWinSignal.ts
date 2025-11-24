import EndGameChecker from "../EndGame/Core/EndGameChecker";
import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHWinSignal')
@ccclass('OEHWinSignal')
export default class OEHWinSignal extends ObjectEventHandler
{
    public how_i_work: string;

    init()
    {

    }
    
    onEnter() 
    {
    }

    updater(dt: number) 
    {
    }

    mechanic(other: cc.Node) 
    {
        EndGameChecker.getInstance().invokeWin();
    }

    
    EUpdate(dt: number) 
    {
    }

    preException(): void 
    {
    }
}
