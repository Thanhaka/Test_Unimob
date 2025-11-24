import { gfm_reg } from "../../../../Support/Decorators";
import { GFactoryManager } from "../../../../Support/GFactory";
import GameMaster from "../../../../Support/GameMaster";
import { ITAObject } from "../../Abstract/ITAObject";

const {ccclass, property, executeInEditMode, help} = cc._decorator;

@gfm_reg()
@ccclass('TAConditions')
export abstract class TAConditions extends ITAObject
{
    @property( 
        {
            readonly: true,
            tooltip: "The name of the condition."
        }
    )
    name: string = "";

    @property(
        {
            visible() {return this._descripton;},
            tooltip: "A short description about how to pass this condition.",
            readonly: true
        }
    )
    abstract _descripton: string;

    @property(
        {
            tooltip: "The amount of times that this condition can be passed to execute the mechanic. `0` mean forever.",
            min: 0,
            type: cc.Integer
        }
    )
    max_run_time: number = 1;

    @property()
    enable_overload_execution: boolean = false;

    @property(
        {
            visible()
            {
                return this.enable_overload_execution
            },
            min: 0
        }
    )
    await_clock: number = 0;

    _ready_up_: boolean = true;

    protected _is_passed: boolean = false;
    
    protected pass()
    {
        if(this.enable_overload_execution)
        {
            const canvas = GameMaster.getInstance().getMainCanvas() as cc.Canvas;
            if(this._ready_up_)
            {
                this._is_passed = true;
                this._ready_up_ = false;
                canvas.scheduleOnce(() => {
                    this._ready_up_ = true;
                }, this.await_clock)
                return;
            }
        }
        else this._is_passed = true;
    }
    
    _passed_time: number = 0; 

    private check_run_time()
    {
        if(this.max_run_time <= 0) return true;
        return (this._passed_time < this.max_run_time);
    }

    private after_passing()
    {
        this._passed_time++;
    }

    public get _is_passing(): boolean
    {
        if(this._is_passed && this.check_run_time())
        {
            this.after_passing();
            return true;
        }
        return false;
    }

    public execute_reset()
    {
        this.do_reset();
        this._is_passed = false;
    }
    protected abstract do_reset();

    public abstract init();
    public abstract update(dt: number);

    public enter_collision(other: cc.Collider, self: cc.Collider)
    {

    }

    public e_update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.e_core_update(dt);
        }
    }

    protected e_core_update(dt)
    {

    }

    constructor()
    {
        super();
        this.name = cc.js.getClassName(this);
    }
}

export const _TAC_S_ = "TAConditions";
//export const _TAC_F_ = GFactoryManager.getInstance().getCreator(_TAC_S_);
export const _TAC_F_ = GFactoryManager.getInstance().safeGetCreator<TAConditions>(_TAC_S_);
