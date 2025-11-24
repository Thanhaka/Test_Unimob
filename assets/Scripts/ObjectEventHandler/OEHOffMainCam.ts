import { oeh_reg } from "../Support/Decorators";
import GameMaster, { gm } from "../Support/GameMaster";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHOffMainCam')
@ccclass('OEHOffMainCam')
export default class OEHOffMainCam extends ObjectEventHandler
{
    public how_i_work: string;

    onEnter() 
    {
    }

    updater(dt: number) 
    {
    }

    mechanic(other: cc.Node) 
    {
        gm.getCamera().node.active = false;
    }

    EUpdate(dt: number) 
    {
    }

    preException(): void 
    {
    }

    init()
    {

    }
}
