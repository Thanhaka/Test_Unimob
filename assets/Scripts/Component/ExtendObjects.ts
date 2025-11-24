import exp = require("constants");
import { AudioId } from "../Config/GameConfig";
import SFXHelper from "../Extend/SFXHelper";
import {supporter} from "../Support/Support";
import { ByTo, Status } from "./ENUM";
import { ExpertEventHandler } from "./ExpertEventHandler";
import {game_constant} from "../Config/GameConstant";
import { global_callback } from "../Callback/GlobalCallback";
import { game_support } from "../Support/GameSupport";
import { NummericCallerPooling } from "../TweeningAction/Conditions/NumberCallPooling";

const {ccclass, property} = cc._decorator;

@ccclass("MainPinHelper")
export class MainPinHelper
{
    @property(
        {
            type: cc.Integer,
            min: 1,
            displayName: "[GLOW] Blink time",
           //visible() {return !!this.glow}
        }
    )
    blinkTime: number = 1;

    @property(
        {
            type: cc.Float,
            min: 0,
            displayName: "[GLOW] Duration each blink",
            //visible() {return !!this.glow}
        }
    )
    durationEachBlink: number = 0.5;

    @property(
        {
            type: cc.Float,
            min: 0,
            displayName: "[GLOW] Delay each blink",
            //visible() {return !!this.glow}
        }
    )
    delayEachBlink: number = 0

    @property( 
        {
            type: cc.Vec2,

        }
    )
    slider: cc.Vec2 = cc.v2(3000, 0);

    @property(
        {
            min: 0
        }
    )
    duration: number = 0.5;

    @property(
        {
            min: 0,
            type: cc.Integer
        }
    )
    clickTime: number = 0;
}

@ccclass("MainPinClickHelper")
export class MainPinClickHelper
{
    @property(
        {
            type: [String]
        }
    )
    targets: string[] = []

    @property(
        {
            type: [cc.Node]
        }
    )
    removes: cc.Node[] = [];

    @property(
        {
            type: cc.Enum(AudioId)
        }
    )
    onClickSFX: AudioId = AudioId.NONE;

    @property({

    })
    delayAfterClicking: number = 0;

    @property(
        {
            type: cc.Enum(AudioId)
        }
    )
    onMoveSFX: AudioId = AudioId.NONE;

    @property()
    vol: number = 1;

    @property(
        {

        }
    )
    enableBlocking: boolean = false;

    @property(
        {
            type: cc.Enum(AudioId),
            visible(){return this.enableBlocking;}
        }
    )
    blockingSFX: AudioId = AudioId.NONE

    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    clicked_events: ExpertEventHandler[] = []
}


@ccclass('NodeControllerHelper')
export class NodeControllerHelper
{
    @property(
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;

    @property(
        {
            type: cc.Enum(Status),
            visible() {return this.target}
        }
    )
    status: Status = Status.ON;

}

export abstract class Effecter
{
    @property(
        {
            type: cc.Node
        }
    )
    target!: cc.Node;

    @property(
        {
            type: undefined
        }
    )
    type?: any;

    @property(
        {
            type: undefined
        }
    )
    value?: any;

    @property(
        {

        }
    )
    duration: number = 1;
}

@ccclass('ScalerEffect')
export class ScalerEffect extends Effecter
{
    @property(
        {
            type: cc.Enum(ByTo),
            override: true
        }
    )
    type: ByTo = ByTo.By;

    @property(

        {
            type: cc.Vec2,
            override: true
        }
    )
    value: cc.Vec2 = cc.v2();
     
    get action()
    {
        if (!this.target) 
        {
            supporter.warn("The target of ", this, " can not be null.");
            return null;
        }

        let action = cc.tween(this.target);
        switch(this.type)
        {
            case ByTo.By:
                action.by(this.duration,
                    {
                        scaleX: this.value.x,
                        scaleY: this.value.y
                    });
                return action;
            case ByTo.To:
                action.to(this.duration,
                    {
                        scaleX: this.value.x,
                        scaleY: this.value.y
                    });
                return action;
        }
    }

    execute()
    {
        const action = this.action.start();
    }
}

export abstract class EasingHelper
{
    @property(
        {
            type: ByTo
            
        }
    )
    type: ByTo = ByTo.By;

    @property({type: undefined})
    value: any;

     @property(
         {
             tooltip: "The total time cost to execute this action."
         }
     )
    duration: number = 0;

    @property()
    easing: string = 'linear';

    @property()
    show_more: boolean = true

    @property({type: [String]})
    _list_: string[] = [];
    @property({type: [String], readonly: false, visible() {return this.show_more}})
    get easing_list()
    {
        if(this._list_.length <= 0)
        {
            this._list_ = game_constant.easing_list;
        }
        return this._list_;
    }

    abstract action(action: cc.Tween<any>);
}
@ccclass('NumericCallerPassHelperManager')
export class NumericCallerPassHelperManager
{
    passer: { passed: boolean }[] = [{passed: false}];

    private _index_: number = 0;

    get passed_time(): number
    {
        return this._index_ - 1;
    }

    get is_ever_pass(): boolean
    {
        if(this._index_ > 0) return true;
        return this.passer[0].passed;
    }

    //get is_current_term_pass(): boolean
    //{
    //    return this.passer[this._index_].passed;
    //}

    pass()
    {
        this.passer[this._index_].passed = true;
        this.passer.push({passed: false})
        this._index_ ++;
    }
}

@ccclass('NumericCallerHelper')
export class NumericCallerHelper
{
    @property(
        {
            type: cc.Integer,
            min: 1,
            tooltip: ""
        }
    )
    target_amount: number = 1;

    @property({})
    _id_: string = game_support.generateUUID('CSI');

    @property({})
    get id() { return this._id_ }
    set id(value) { this._id_ = value }

    @property(
        {
            tooltip: "Renew the current id."
        }
    )
    set refresh(value: boolean)
    {
        if(value) this._id_ = game_support.generateUUID('CSI');
    }
    get refresh() { return false; }

    @property(
        {
            tooltip: "Regist this NumericHelper to the `PoolingSingleton`, this will improve the data accessing state."
        }
    )
    regist_to_pooling: boolean = true;

    _called_num_: number = 0;
    passer: NumericCallerPassHelperManager = new NumericCallerPassHelperManager();

    reset()
    {
        this._called_num_ = 0;
    }

    init(func: Function, binder = null)
    {
        global_callback.register(this.id);
        global_callback.quickRegAtId(this.id, func, binder);
        if(this.regist_to_pooling)
        {
            NummericCallerPooling.instance().register(this);
        }
    }

    call(amount: number = 1)
    {
        this._called_num_ += amount;
        if(this._called_num_ >= this.target_amount)
        {
            this.passer.pass();
            return true;
        }
        return false;
    }

    get percent()
    {
        return this._called_num_/this.target_amount;
    }

    get percent_once()
    {
        if(this.passer.is_ever_pass) return 1;
        return this.percent;
    }

}