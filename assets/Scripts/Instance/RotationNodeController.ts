import {ClickEventHelper} from "../Component/ClickEventHelper";
import {ExpertComponent} from "../Component/ExpertComponent";
import {supporter} from "../Support/Support";

const {ccclass, property} = cc._decorator;

@ccclass
export default class RotationNodeController extends ClickEventHelper
{

    @property(
        {
            type: cc.Node
        }
    )
    target_rotation_node!: cc.Node;

    @property(
        {
            min: 0
        }
    )
    max: number = 1;

    _start_point_: cc.Vec2 = cc.v2(0,0);
    _rad_: number = 0;

    protected init(): void 
    {
        this._rad_ = this.target_rotation_node.width/2;
    }

    preException(): void 
    {
    
    }

    onMouseDown(event: any) 
    {
        this._start_point_ = event.touch.getLocation();    


    }

    onMouseMove(event: any) 
    {
        const r = this.target_rotation_node.convertToWorldSpaceAR(cc.v2(0, 0))

        const vec = event.touch.getLocation();

        const st = this.clamp_pos(this._start_point_);
        const vv = this.clamp_pos(vec)

        let a1 = this.angle_to_point(this.target_rotation_node, st);
        let a2 = this.angle_to_point(this.target_rotation_node, vv);

        let angle = a2 - a1;
        angle = supporter.max_min(this.max, angle)

        this.target_rotation_node.angle += (angle);
        this._start_point_ = vec;
    }

    onMouseUp(event: any) 
    {
        
    }

    clamp_pos(position: cc.Vec2)
    {
        let v = this.target_rotation_node.parent.convertToNodeSpaceAR(position);
        const l = cc.Vec2.distance(cc.v2(0,0), v);

        const X = v.x/l;
        const Y = v.y/l;

        if(l > this._rad_)
        {
            v.x = X * this._rad_; 
            v.y = Y * this._rad_; 
        }
        return this.target_rotation_node.parent.convertToWorldSpaceAR(v);
    }

    angle_to_point(target: cc.Node, point: cc.Vec3 | cc.Vec2)
    {

        let angle = 0;
        if(point instanceof cc.Vec3)
            {
                let np = target.parent.convertToNodeSpaceAR(point);
                const v = cc.v3(1);
                let vec1 = cc.v2(np.x, np.y);
                let vec2 = cc.v2(v.x, v.y);
                const t = vec1.cross(vec2)
                let a = vec1.angle(vec2)

                angle = (t < 0 ? ( -a+ 2*Math.PI) : a);
            }
            else 
            {
                let np = target.parent.convertToNodeSpaceAR(point);
                const v = cc.v2(1);
                const t = v.cross(np);
                let a = np.angle(v)

                angle = (t < 0 ? ( -a + 2*Math.PI) : a);
            }

            //console.log(angle)
        return supporter.rad_to_degree(angle);
    }
}
