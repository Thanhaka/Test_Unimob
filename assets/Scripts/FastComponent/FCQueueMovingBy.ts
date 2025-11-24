import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Queue Moving By')
export default class FCQueueMovingBy extends FastComponent 
{
    @property(
        {
            type: cc.Vec3
        }
    )
    distance: cc.Vec3 = cc.v3(0, 0, 0);

    @property( 
        {

        }
    )
    duration: number = 0;

    _is_moving: boolean = false;
    _queue_num: number = 0;

    _action: cc.Tween = null;

    protected mechanic() 
    {
        if(!this._is_moving)
        {
            this.INVOKE();   
        }
        else
        {
            this.ADD();
        }
    }

    protected init(): void 
    {
        this.REVOKE();
        this.REGISTER();
    }

    protected update(dt: number): void 
    {
        if(this._queue_num > 0)    
        {
            if(!this._is_moving)
            {
                this.INVOKE();
                this._queue_num--;
            }
        }
    }

    protected REVOKE()
    {
        this._action = cc.tween(this.node);        
    }

    protected REGISTER()
    {
        this._action.by(this.duration, {position: this.distance}).call( () => {this._is_moving = false;});
    }

    preException(): void 
    {
        
    }

    ADD()
    {
        this.REVOKE();
        this.REGISTER();
        this._queue_num ++;
    }

    INVOKE()
    {
        this._action.start();
        this._is_moving = true;
    }
}
