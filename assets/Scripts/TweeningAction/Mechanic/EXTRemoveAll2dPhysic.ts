import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTRemoveAll2dPhysic')
export default class EXTRemoveAll2dPhysic extends EXTObject 
{
    @property({visible() {return false;}, override: true})
    duration: number = 0;

    _descripton: string = "Do remove all the 2d physic components from the node.";

    @property(
        {
            displayName: "[ALL]",
            visible()
            {
                return !(this.box_collider || this.circle_collider || this.polygon_collider || this.box_physic || this.circle_physic || this.chain_physic || this.polygon_physic);
            }
        }
    )
    all: boolean = false
    @property(
        {
            displayName: "[COLLIDER] box", visible() {return !this.all}
        }
    )
    box_collider: boolean = false;

    @property(
        {
            displayName: "[COLLIDER] circle", visible() {return !this.all}
        }
    )
    circle_collider: boolean = false;

    @property(
        {
            displayName: "[COLLIDER] polygon", visible() {return !this.all}
        }
    )
    polygon_collider: boolean = false;

    @property(
        {
            displayName: "[PHYSIC] box", visible() {return !this.all}
        }
    )
    box_physic: boolean = false;

    @property(
        {
            displayName: "[PHYSIC] circle", visible() {return !this.all}
        }
    )
    circle_physic: boolean = false;

    @property(
        {
            displayName: "[PHYSIC] chain", visible() {return !this.all}
        }
    )
    chain_physic: boolean = false;

    @property(
        {
            displayName: "[PHYSIC] polygon", visible() {return !this.all}
        }
    )
    polygon_physic: boolean = false;

    @property(
        {
            displayName: "[RIGID BODY]", visible() {return this.box_physic || this.circle_physic ||this.chain_physic || this.polygon_physic }
        }
    )
    rigid_body: boolean = false;
    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let node = game_support.getTargetFromTween(action);
        action.call( () =>
        {
            if(this.box_physic || this.all) node!.removeComponent(cc.PhysicsBoxCollider);
            if(this.circle_physic || this.all) node!.removeComponent(cc.PhysicsCircleCollider);
            if(this.chain_physic || this.all) node!.removeComponent(cc.PhysicsChainCollider);
            if(this.polygon_physic || this.all) node!.removeComponent(cc.PhysicsPolygonCollider);

            if(this.box_collider || this.all) node!.removeComponent(cc.BoxCollider);
            if(this.circle_collider || this.all) node!.removeComponent(cc.CircleCollider);
            if(this.polygon_collider || this.all) node!.removeComponent(cc.PolygonCollider);

            if(this.rigid_body || this.all) node!.removeComponent(cc.RigidBody);
        })
        
        return action;
    }

}
