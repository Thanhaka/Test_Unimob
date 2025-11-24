import { FastComponent } from "../Component/FastComponent";
import { CameraZoomer } from "../ObjectEventHandler/OEHCamera";
import { oeh_reg } from "../Support/Decorators";

const {ccclass, property, menu} = cc._decorator;

@ccclass()
@menu('Fast Component/Camera/Zoomer')
export default class FCCamera extends FastComponent 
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
        if(!this.camera) this.camera = this.node.getComponent(cc.Camera);
    }

    mechanic() 
    {
        cc.tween(this.camera).delay(this.zoom.pre_delay).to(this.zoom.duration, {zoomRatio: this.zoom.target}).start();
    }

    preException(): void 
    {
    }
}
