import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

enum TransformType
{
    SPHERE,
    CUBE
}

@e_gfm_reg(_ExtO_S_)
@ccclass('EXT3DTransform')
export default class EXT3DTransform extends EXTObject
{
    @property({visible() {return false;}, override: true})
    duration: number = 0;


    _descripton: string = "Tranform 2d object to 3d object.";

    @property(
        {
            type: cc.Enum(TransformType)
        }
    )
    type: TransformType = TransformType.SPHERE;

    @property(
        {
            min: 0,
            visible() {return this.type === TransformType.SPHERE}
        }
    )
    rad: number = 1;

    @property(
        {
            type: cc.Vec3,
            visible() {return this.type === TransformType.CUBE}
        }
    )
    size: cc.Vec3 = cc.v3(1,1,1);

    @property(
        {

        }
    )
    add_3d_rigid: boolean = true;

    @property(
        {
            min: 0,
            visible() {return this.add_3d_rigid}
        }
    )
    mass: number = 10;

    @property(
        {
            type: cc.PhysicsMaterial
        }
    )
    material: cc.PhysicsMaterial = null;

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let node = game_support.getTargetFromTween(action);
        action.call( () =>
        {
            //game_support.remove_component(node, cc.PhysicsCollider);
            node.removeComponent(cc.PhysicsCollider);
            node.removeComponent(cc.RigidBody)
            if(this.add_3d_rigid)
            {
                let ret = node.addComponent(cc.RigidBody3D);
                ret.mass = this.mass;
                ret.linearDamping = -10;
                ret.angularDamping = 0;
            } 
            switch(this.type)
            {
                case TransformType.SPHERE:
                    let sp = node.addComponent(cc.SphereCollider3D);
                    sp.radius = this.rad;
                    sp.sharedMaterial = this.material;
                    break;
                case TransformType.CUBE:
                    let cb = node.addComponent(cc.BoxCollider3D);
                    cb.size = this.size;
                    cb.sharedMaterial = this.material;
                    break;
            }
            
            node.is3DNode = true;
        })

        return action;
    }

    
}
