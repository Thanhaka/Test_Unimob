import { pathToFileURL } from "url";
import { CleanType } from "../Component/ENUM";

const {ccclass, property, executeInEditMode, playOnFocus, menu} = cc._decorator;

enum State{
    SCALE_1,
    DELAY,
    SCALE_2,
    FINISH
}



@ccclass
@executeInEditMode
@playOnFocus
@menu('Wizzard/Notify Node')
export default class NotifyNode extends cc.Component 
{
    @property()
    action: boolean = false;

    @property()
    target: number = 3;

    @property()
    duration_1: number = 0.25;

    @property()
    delay: number = 0.25;

    @property()
    duration_2: number = 1;

    @property()
    is_clean: boolean = true;

    @property()
    _temp_: number = 0;

    @property(
        {
            type: cc.Enum(CleanType)
        }
    )
    clean_type: CleanType = CleanType.COMPONENT;

    @property(
        {
            type: cc.Enum(State),
            visible(){return false;}
        })
    state: State = State.SCALE_1;

    init()
    {

    }

    static create(target: number = 3, duration_1: number = 0.25, delay: number = 0.25, duration_2: number = 1, clean_type: CleanType = CleanType.COMPONENT)
    {
        let ret = new NotifyNode();
        ret.target = target;
        ret.duration_1 = duration_1;
        ret.duration_2 = duration_2;
        ret.delay = delay;
        ret.clean_type = clean_type;
        return ret;
    }

    set(target: number = 3, duration_1: number = 0.25, delay: number = 0.25, duration_2: number = 1, clean_type: CleanType = CleanType.COMPONENT)
    {
        this.target = target;
        this.duration_1 = duration_1;
        this.duration_2 = duration_2;
        this.delay = delay;
        this.clean_type = clean_type;
    }

    protected update(dt: number): void 
    {
        if(CC_EDITOR && this.action)    
        {
            switch(this.state)
            {
                case State.SCALE_1:
                    this.scale_state(dt, this.target, this.duration_1, State.DELAY);
                    break;
                case State.DELAY:
                    this.delay_(dt);
                    break;
                case State.SCALE_2:
                    this.scale_state(dt, 0, this.duration_2, State.FINISH);
                    break;
                case State.FINISH:
                    switch(this.clean_type)
                    {
                        case CleanType.COMPONENT:
                            this.destroy();
                            return;
                        case CleanType.NODE:
                            this.node.removeFromParent(true);
                            return;
                    }
                    break;
            }
        }
    }

    execute()
    {
        this.action = true;
    }

    scale_state(dt: number, target: number, duration: number, on_finish: State)
    {
        this._temp_ += dt;
        let ret = (target - this.node.scale) * dt/duration;
        this.node.scale += ret;
        if(this._temp_ >= duration)
        {
            this.state = on_finish;
            this._temp_ = 0;
        }
    }

    delay_(dt: number)
    {
        this._temp_ += dt;
        if(this._temp_ >= this.delay)
        {
            this.state = State.SCALE_2;
            this._temp_ = 0;
        }
    }
}
