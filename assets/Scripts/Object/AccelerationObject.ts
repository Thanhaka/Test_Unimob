import { ExpertComponent } from "../Component/ExpertComponent";

const {ccclass, property, executeInEditMode} = cc._decorator;

@ccclass('AccelerationObjectHelper')
export class AccelerationObjectHelper
{
    @property(
        {
            min: 0
        }
    )
    acc_x: number = 1;

    @property(
        {
            min: 0
        }
    )
    acc_y: number = 1;
}

@ccclass('AccelerationConditionHelper')
export class AccelerationConditionHelper
{
    @property(
        {
            max: 0
        }
    )
    min: number = -250;

    @property(
        {
            min: 0
        }
    )
    max: number = 250;
}

@ccclass
@executeInEditMode
export default class AccelerationObject extends ExpertComponent
{
    @property( 
        {
            type: cc.RigidBody,
            visible() {return !!this.rigid_body},
            readonly: true
        }
    )
    rigid_body: cc.RigidBody = null

    @property(
        {
            visible() {return !!this.rigid_body},
        }
    )
    condition: AccelerationConditionHelper = new AccelerationConditionHelper();

    @property( 
        {
            visible() {return !!this.rigid_body},
            type: AccelerationObjectHelper,
        }
    )
    acceleration: AccelerationObjectHelper = new AccelerationObjectHelper();

    @property( 
        {
            tooltip: "Look new delta time, this fix physic problem when the fps is too low. `0` mean use the default update which mean the delta time will be the director's deltatime."
            ,min: 0
        }
    )
    delta_time: number = 0;

    protected init(): void 
    {
        if(CC_EDITOR) this.rigid_body = this.node.getComponent(cc.RigidBody);    
        else 
        {
            if(this.delta_time > 0)
            {
                this.schedule( () => {this._acceleration()}, this.delta_time);
            }
        }
    }
    
    preException(): void 
    {
        
    }

    protected update(dt: number)
    {
        if(CC_EDITOR) this._e_update(dt);        
        else this._update(dt);
    }

    _update(dt: number)
    {
        if(this.delta_time > 0) return;
        this._acceleration();
    }

    _acceleration()
    {
        if (!!this.rigid_body.linearVelocity)
        {
            if (this.rigid_body.linearVelocity.y < this.condition.min || this.rigid_body.linearVelocity.y > this.condition.max)
            {
                this.rigid_body.linearVelocity = cc.v2(this.rigid_body.linearVelocity.x * this.acceleration.acc_x, this.rigid_body.linearVelocity.y * this.acceleration.acc_y);
            }
        }
    }

    _e_update(dt: number)
    {

    }
}
