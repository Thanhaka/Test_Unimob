import { FastComponent } from "../Component/FastComponent";
import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHQueueMovingBy')
@ccclass('OEHQueueMovingBy')
export default class OEHQueueMovingBy extends ObjectEventHandler 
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

    @property( 
        {

        }
    )
    pre_delay: number = 0;

    init()
    {

    }

    public how_i_work: string;

    onEnter() 
    {
        this.REVOKE();
        this.REGISTER();
    }

    EUpdate(dt: number) 
    {

    }

    _is_moving: boolean = false;
    _queue_num: number = 0;

    _action: cc.Tween = null;

    mechanic() 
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

    updater (dt: number): void 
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
        this._action = cc.tween(this._grandpa);        
    }

    protected REGISTER()
    {
        this._action.delay(this.pre_delay).by(this.duration, {position: this.distance}).call( () => {this._is_moving = false;});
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
