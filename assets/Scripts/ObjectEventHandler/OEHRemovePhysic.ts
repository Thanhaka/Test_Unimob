import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHRemovePhysic')
@ccclass('OEHRemovePhysic')
export default class OEHRemovePhysic extends ObjectEventHandler
{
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

    init()
    {

    }

    how_i_work: string;

    EUpdate(dt: number)
    {
        if((!this.circle_physic && !this.box_physic && !this.chain_physic && !this.polygon_physic))
        {
            this.rigid_body = false;
        }
    }

    mechanic(other: cc.Node)
    {
        if(this.box_physic || this.all) this._grandpa.removeComponent(cc.PhysicsBoxCollider);
        if(this.circle_physic || this.all) this._grandpa.removeComponent(cc.PhysicsCircleCollider);
        if(this.chain_physic || this.all) this._grandpa.removeComponent(cc.PhysicsChainCollider);
        if(this.polygon_physic || this.all) this._grandpa.removeComponent(cc.PhysicsPolygonCollider);

        if(this.box_collider || this.all) this._grandpa.removeComponent(cc.BoxCollider);
        if(this.circle_collider || this.all) this._grandpa.removeComponent(cc.CircleCollider);
        if(this.polygon_collider || this.all) this._grandpa.removeComponent(cc.PolygonCollider);

        if(this.rigid_body || this.all) this._grandpa.removeComponent(cc.RigidBody);

    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
