import { CameraZoomer } from "../../ObjectEventHandler/OEHCamera";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTZoomingCamera')
export default class EXTZoomingCamera extends EXTObject
{
    _descripton: string = "Cast an action to zooming the camera.";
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
    zoom: CameraZoomer = new CameraZoomer();
     
    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () =>
        {
            cc.tween(this.camera).delay(this.zoom.pre_delay).to(this.zoom.duration, {zoomRatio: this.zoom.target}).start();
        })
        return action;
    }

}
