import {ExpertComponent} from "./ExpertComponent";
import executeInEditMode = cc._decorator.executeInEditMode;
import {StartUp} from "./ENUM";

const {ccclass, property, menu} = cc._decorator;

@ccclass()
@executeInEditMode()
export abstract class FastComponent extends ExpertComponent
{

    //
    protected antiDuplicate = false;

    @property(
        {

        }
    )
    viewFullDetails: boolean = true;

    /**
     * @des A temp variable to storage temp data which help the `executeLog` function more detail.
     *
     * @protected
     */
    @property(
        {
            multiline: true,
            readonly: true
        }
    )
    protected _temp;

    @property(
        {
            tooltip: "Enable this mean you execute this `Component` on after it starting.",
            visible() {return this.viewFullDetails;},
            type: cc.Enum(StartUp)
        }
    )
    start_up_state: StartUp = StartUp.NO_START_UP;

    @property(
        {
            type: cc.Integer,
            tooltip: "The max time this component can be executed. `0` mean it can be executed infinite times.",
            min: 0,
            visible() {return this.viewFullDetails;}
        }
    )
    maxRunTime: number = 0;

    @property(
        {
            tooltip: "The timer will be delay before this component casting the `execute` event.",
            type: cc.Float,
            min: 0,
            visible() {return this.viewFullDetails;}
        }
    )
    preDelayExecuting: number = 0;

    @property(
        {
            tooltip: "Uncheck this wont log something out. Maybe nothing happen.",
            visible() {return this.viewFullDetails;}
        }
    )
    selfLog: boolean = true;

    _runTime: number = 0;

    @property(
        {
            readonly: true,
            tooltip: "The total time this `FastComponent` will cost to be executed. You might need this",
            visible()
            {
                return !!this._totalTimeCost && this.viewFullDetails;
            }
        }
    )
    _totalTimeCost: string = "";


    public execute()
    {
        if(this.runTimeChecker())
        {
            this.scheduleOnce( () =>
            {
                this.executeRunner();
                if(this.selfLog) this.executeLog();
            },this.preDelayExecuting)
        }
    }

    protected abstract mechanic();

    private executeRunner()
    {
        this._runTime++;
        this.mechanic();
    }
    protected executeLog()
    {
        this.quickLog("EXECUTED! at " + this.node.name);
    }

    private runTimeChecker()
    {
        if(this.maxRunTime <= 0) return true;
        return this._runTime < this.maxRunTime;
    }

    _oned_: boolean = false;

    protected onLoad(): void 
    {
        super.onLoad()
        if(CC_EDITOR) return;
        
        switch(this.start_up_state)
        {
            case StartUp.ON_LOAD_STATE:
                this.execute();
                break;
            case StartUp.ON_LOAD_ENABLE:
                this.execute();
                this._oned_ = true;
                break;
        }
    }

    protected start()
    {
        if(CC_EDITOR) return;
        switch(this.start_up_state)
        {
            case StartUp.START_STATE:
                this.execute();
                break;
            case StartUp.ON_START_ENABLE:
                this.execute();
                this._oned_ = true;
                break;
        }
    }

    protected onEnable(): void 
    {
        if(CC_EDITOR) return;
        switch(this.start_up_state)
        {
            case StartUp.ON_ENABLE_STATE:
                this.execute();
                break;
            case StartUp.ON_LOAD_ENABLE:
                if(this._oned_) this.execute();
                break;
            case StartUp.ON_START_ENABLE:
                if(this._oned_) this.execute();
                break;
        }
    }

    protected update(dt: number) {
        if(CC_EDITOR)
        {
            this.updateTimer();
            this.updater(dt);
        }
        else
        {
            this.pv_updater(dt)
        }
    }

    protected updateTimer()
    {
        if(this.preDelayExecuting > 0)
        {
            this._totalTimeCost = "Pre-delay: " + this.preDelayExecuting + "s";
        }
    }

    protected updater(dt: number)
    {

    }

    protected pv_updater(dt: number)
    {

    }
}
