import {FastComponent} from "../Component/FastComponent";
import Type = cc.Sprite.Type;
import Pow = sp.spine.Pow;
import EventHandler = cc.Component.EventHandler;

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/Arrow')
export default class FCArrow extends FastComponent
{
    @property(
        {
            type: cc.Sprite
        }
    )
    arrow: cc.Sprite = null;

    @property()
    reverse: boolean = false;

    @property()
    preview: boolean = false;

    @property(
        {
            min: 0,
            max: 1
        }
    )
    jump: number = 0.05

    @property(
        {

        }
    )
    interval: number = 0.05;

    @property(
        {
            type: cc.Integer,
            min: -1
        }
    )
    loopTime: number = 0;

    @property()
    delayEnd: number = 0;

    @property(
        {
            type: [EventHandler]
        }
    )
    event: EventHandler[] = [];


    protected mechanic()
    {
        if(!CC_EDITOR)
        {
            this.arrow.fillRange = 0;
            this._init();
            if(this.loopTime < 0) this.loopTime = cc.macro.REPEAT_FOREVER;
            this.action();
            this.schedule(this.action, this.interval);
        }
    }

    _looped: number = 0;

    _timer: number = 0;
    protected updater(dt: number)
    {
        if(this.arrow)
        {
            this.arrow.type = Type.FILLED;

            this._init();

            if(this.preview)
            {
                this._timer += dt;
                if(this._timer >= this.interval)
                {
                    this.arrow.fillRange += this.jump * this._dir;
                    this._timer -= this.interval;
                }
                if(Math.abs(this.arrow.fillRange) >= 1)
                {
                    this.arrow.fillRange = 0;
                }
            }
        }
    }

    _init()
    {
        this._dir = 1;
        this._start_ = 0;

        if(this.reverse)
        {
            this._dir = -1;
            this._start_ = 1;
        } 

        this.arrow.fillStart = this._start_;
    }

    _start_: number = 0;
    _dir: number = 1;
    _delayX: boolean = false;
    _dt: number = 0;

    action()
    {
        if(this._delayX)
        {
            this._dt += cc.director.getDeltaTime();


            if(this._dt >= this.delayEnd)
            {
                this._dt = 0;
                this.arrow.fillRange = this._start_;
                this._delayX = false;
                if(this.loopTime != cc.macro.REPEAT_FOREVER && this._looped > this.loopTime)
                {
                    this.unschedule(this.action);
                }
            }
            return;
        }

        this.arrow.fillRange += this.jump * this._dir;
        if(Math.abs(this.arrow.fillRange) >= 1)
        {
            this._looped ++;
            this._delayX = true;
            for(const ret of this.event)
            {
                ret.emit([]);
            }
        }
    }

    preException(): void {
    }

}
