import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChangePhysicType')
export default class EXTChangePhysicType extends EXTObject
{
    _descripton: string = "Change Physic type of cc.Rigidbody 2D";

    @property(
        {
            min: 0,
            override: true,
            visible: false
        }
    )
    duration: number = 0;

    @property({
        type: cc.RigidBody,
    })
    rig !: cc.RigidBody ;

    @property({
        type: cc.RigidBodyType,
        
    })
    type: cc.RigidBodyType = cc.RigidBodyType.Static;

    @property({
        type: String
    }) group : string = '';


    protected _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(() => 
        {
            this.rig.node.group = this.group;
            this.rig.type = this.type;
            let collider = this.rig.node.getComponents(cc.PhysicsCollider);
            collider.forEach(( element)=>{
                element.apply();    
            })
        })
        return action;
    }

   
}
