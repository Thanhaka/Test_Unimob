import {ExpertComponent} from "../Component/ExpertComponent";
import {supporter} from "../Support/Support";
import TweeningComponent from "../TweeningAction/TweeningComponnet";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SingleSmart extends ExpertComponent
{
    @property()
    _gen_uuid_: boolean = false;
    @property(
        {
            visible() { return !this._gen_uuid_ }
        }
    )
    get generate_uuid() {return this._gen_uuid_}
    set generate_uuid(value: boolean)
    {
        this._gen_uuid_ = value;
        if(value)
        {
            this.self_generate_uuid();
        }
    }

    self_generate_uuid()
    {
        this.id = supporter.GenerateUN();
        return this;
    }

    @property(
        {
            type: cc.Integer,
            readonly: true,
            visible() {return this.id != 0}
        }
    )
    id: number = supporter.GenerateUN();

    @property({ type: TweeningComponent })
    _tween_!: TweeningComponent;
    @property(
        {
           type: TweeningComponent 
        }
    )
    get tweening_component() { return this._tween_ }
    set tweening_component(value: TweeningComponent) { this._tween_ = value; }

    _action_: cc.Tween<any>;

    _duration_: number = 0;

    _start_: number = 0;

    preException(): void 
    {
    
    }

    execute()
    {
        this._tween_._action.start();
        this._start_ = Date.now();
    }

    protected start(): void 
    {
        if(!CC_EDITOR)
        {
            if(this._tween_ && this._tween_._action)
            {
                for (const ret of this._tween_._action._actions) 
                {
                    this._duration_ += ret._duration;
                }
            }
        }
    }

    is_executing()
    {
        let current = Date.now();
        return !((current - this._start_)/1000 >= this._duration_);
    }
}

export class SingleSmartInstance
{
    _smarts_: SingleSmart[] = [];

    private static _instance_: SingleSmartInstance;
    public static get_instance()
    {
        if(SingleSmartInstance._instance_) return SingleSmartInstance._instance_;
        else 
        {
            let ret = new SingleSmartInstance();
            ret.init();
            SingleSmartInstance._instance_ = ret;
        }
    }

    init()
    {
        
    }

    register(target: SingleSmart)
    {
        let ret = this._smarts_.find(temp => {return temp.id == target.id});
        if(ret)
        {
            this.register(target.self_generate_uuid());
            return;
        }
        this._smarts_.push(target);
    }

    execute(id: number)
    {
        let ret = this._smarts_.find(temp => {return temp.id === id});
        if(ret && ret.is_executing())
        {
            ret.execute();
        }
    }
}
