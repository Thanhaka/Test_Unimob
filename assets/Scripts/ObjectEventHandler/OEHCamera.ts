import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@ccclass('CameraZoomer')
export class CameraZoomer
{
    @property(
        {
            min: 0
        }
    )
    pre_delay: number = 0;

    @property(
        {

        }
    )
    target: number = 1;

    @property(
        {
        }
    )
    duration: number = 0;
}

@oeh_reg('OEHCamera')
@ccclass('OEHCamera')
export default class OEHCamera extends ObjectEventHandler
{
    @property( 
        {
            type: cc.Camera
        }
    )
    camera: cc.Camera = null;

    @property(
        {
            type: CameraZoomer
        }
    )
    zoom: CameraZoomer = null;

    init()
    {
        
    }

    public how_i_work: string;

    onEnter() 
    {
        this.camera = this._grandpa.getComponent(cc.Camera);
    }

    updater(dt: number) 
    {

    }
    
    mechanic(other: cc.Node) 
    {
        cc.tween(this.camera).delay(this.zoom.pre_delay).to(this.zoom.duration, {zoomRatio: this.zoom.target}).start();
    }

    EUpdate(dt: number) 
    {
    }

    preException(): void 
    {
    }
}
