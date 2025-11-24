import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHChangeTargetzIndex')
@ccclass('OEHChangeTargetzIndex')
export default class OEHChangeTargetzIndex extends ObjectEventHandler
{
    @property( 
        {
            type: cc.Integer
        }
    )
    zIndex: number = 1;
    public how_i_work: string;
    init()
    {

    }
    onEnter() {
    }
    updater(dt: number) {
    }
    mechanic(other: cc.Node) 
    {
        other.zIndex = this.zIndex;
    }
    EUpdate(dt: number) {
    }
    preException(): void {
    }
    


}
