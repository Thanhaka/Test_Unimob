import {BaseMasterClass, ExpertComponent} from "../../Component/ExpertComponent";
import {game_support} from "../../Support/GameSupport";
import {forceOverride, readonly} from "../../Support/Decorators";
import OEHComponent from "./OEHComponent";

const {ccclass, property} = cc._decorator;

@ccclass('ObjectEventHandler')
export abstract class ObjectEventHandler extends BaseMasterClass
{
    @property()
    viewFullDetails: boolean = false;

    @property( {} )
    public startup: boolean = false;

    @property( {min: 0} )
    protected preDelay: number = 0;

    @property( {type: cc.Integer, min: 0, tooltip: "The max amount of time this Object can be executed. `0` mean run forever."} )
    protected maxRunTime: number = 0;

    @property( {type: cc.Integer, min: -100, max: 100, tooltip: "The priority of the OEH, this determine which one is run first"} )
    protected order: number = 0;

    @property( {readonly:true, visible(){return true;}} )
    protected _name: string;

    @property( {readonly:true, visible(){return this.viewFullDetails;}} )
    _log: string;

    @property( {readonly:true, visible(){return this.viewFullDetails;}} )
    protected _uuid: string;

    @property( {readonly:true, type: cc.Component, visible(){return this.viewFullDetails;}} )
    protected _parent: cc.Component = null;

    @property( {readonly:true, type: cc.Node, visible(){return this.viewFullDetails;}} )
    protected _grandpa: cc.Node = null;

    @property( {visible(){return this.viewFullDetails;}, tooltip: "Check this mean this Object will log everytime it executed."} )
    protected _executingLog: boolean = true;

    private _runTime: number = 0;
    public abstract how_i_work: string;

    constructor()
    {
        super();
        this.baseInit();
        this.init();            //< This cause the error `Under the hood` at the editor.
    }

    public get getUUID() {return this._uuid;}

    public getOrder()
    {
        return this.order;
    }

    private baseInit()
    {
        this._name = this.constructor.name;
        this._log = "[" + this._name + "] Log: ";
        this._uuid = game_support.generateUUID();
    }

    public setParent(oehComp: cc.Component)
    {
        this._parent = oehComp;
        this._grandpa = this._parent.node;
    }

    public correctUUID(uuid: string)
    {
        return (this._uuid === uuid);
    }

    /**
     * @description Called by `OEHComponent`
     */
    public execute(other: cc.Node = null)
    {
        if(this.executeChecker())
        {
            this._parent.scheduleOnce(
                () =>
                {
                    this.mechanic(other);
                    this.executed();
                },
                this.preDelay
            )
        }
    }



    /**
     * @OVERRIDEABLE
     *
     * @protected
     */
    protected executingLog()
    {
        this.quickLog("Executed at uuid: " + this._uuid + ".",
            "Run time: " + this._runTime + "/" + this.maxRunTime, this);
    }

    private executeChecker()
    {
        if(this.maxRunTime <= 0 ) return true;
        return this._runTime < this.maxRunTime;
    }

    private executed()
    {
        this._runTime ++;
        if(this._executingLog) this.executingLog();
    }

    @readonly
    public update(dt: number)
    {
        if(!CC_EDITOR) this.updater(dt);
        else this.EUpdate(dt);
    }

    @readonly
    public onLoad()
    {
        if(this.startup) this.execute();
        this.onEnter();
        this.preException();
    }

    /**********************************************************************************
     * @ABSTRACTS_FUNCs
     *
     * @Life_Cycle
     *
     * ObjectEventHandler.constructor() -> ObjectEventHandler.init()
     * `init() run at the constructor of itself`
     *
     * OEHComponent.init() -> OEHContainer.onEnter() -> ObjectEventHandler.onEnter()
     * `onEnter() run at the OEHContainer.onEnter() state which is run in the OEHComponent.onLoad() contain the OEHComponent.init() state`
     *
     * OEHComponent.update(dt) -> OEHContainer.visit() -> ObjectEventHandler.update(dt)
     * `update(dt) run at he OEHContainer.visit(dt) state which is run in the OEHComponent.update(dt) state
     *
     * OEHComponent.update(dt) -> OEHPreviewContainer.visit(dt) -> ObjectEventHandler.EUpdate(dt)
     * `EUpdate(dt) run at the OEHPreviewContainer.visit(dt) state which is only run in 'Editor-Mode' in the OEHComponent.update(dt) state`
     *
     * mechanic(other) is executed after meeting the executing condition.
     *
     **********************************************************************************/

    /**
     *
     */
    @forceOverride
    init() {}       //< We can make this to be abstract to force override. But it causes the `under the hood` error, which mean this function is marked as abstract which also mean this function is not a function (I really do not understand why the hell it is an error). So we can not call a not-a-function function in the constructor, right?. So, this why I created the @forceOverride decorator. This sheep will send a `debugger` to stop the game-play if you did not override this function.

    /**
     * @description Run at beginning state
     */
    abstract onEnter();

    /**
     * @description This function only run at RUNTIME_MODE
     * @param dt The delta time
     */
    abstract updater(dt: number);

    /**
     * @description The mechanic of this Object
     * @param other The target collider of the Grandpa
     */
    abstract mechanic(other: cc.Node);

    /**
     * @description This function only run at EDITOR_MODE
     * @param dt The delta time
     */
    abstract EUpdate(dt: number);
}
