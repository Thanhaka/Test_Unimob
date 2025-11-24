import Component = cc.Component;
import {CallbackMaster} from "../Callback/CallbackMaster";

const {ccclass, property} = cc._decorator;


abstract class AbstractEventHandler
{
    @property(
        {
            type: Component.EventHandler,
            tooltip: "Drag the node to get it event(callback) here."
        }
    )
    event: Component.EventHandler = new Component.EventHandler();

    @property(
        {

        }
    )
    boundingTarget: boolean = false;

    @property(
        {
            type: cc.Node,
            tooltip: "This target node will be bound to the event -> `event(TARGET-NODE, TargetEvent)`.",
            visible()
            {
                return this.enableExtraTarget;
            }
        }
    )
    targetNode: cc.Node = null;

    abstract execute();
}

@ccclass('ExpertEventHandler')
export class ExpertEventHandler extends AbstractEventHandler
{
    @property(
        {
            type: ExpertEventHandler,
            tooltip: "The event target will be bound to the event: `event(TargetNode, TARGET-EVENT)`.",
            visible()
            {
                return this.boundingTarget;
            }
        }
    )
    targetEvent: ExpertEventHandler = null;

    execute()
    {
        let ret = [this.targetNode, () => {if(this.targetEvent) this.targetEvent.execute();}];
        this.event.emit(ret);
    }
}

@ccclass('MasterEventHandler')
export class MasterEventHandler extends ExpertEventHandler
{
    private _func: Function = null;
    _callback: CallbackMaster = null;
    private _isInit: boolean = false;

    @property(
        {
            type: cc.Integer,
            tooltip: "The number time that this Event can be executed.",
            visible()
            {
                return !this.eventOnly;
            }
        }
    )
    runTime: number = 0;

    @property(
        {
            type: cc.Integer,
            tooltip: "The order of this event, this determine the priority to call this event. The higher this variable the more prioritize this event.",
            visible()
            {
                return !this.eventOnly;
            }
        }
    )
    order: number = 0;

    @property(
        {
            readonly: true,
            tooltip: "This node will be converted to the `CallbackMaster` will also be stored in the `CallbackManager`."
        }
    )
    private readme: string = "This node will be converted to the `CallbackMaster` will also be stored in the `CallbackManager`.";

    getCallbackMaster()
    {
        this.init();
        return this._callback;
    }


    protected init()
    {
        if(!this._isInit)
        {
            this._func = () =>
            {
                let ret = [this.targetNode, () => {if(this.targetEvent) this.targetEvent.execute();}];
                this.event.emit(ret);
            }

            this._callback = CallbackMaster.create(this._func,null, this.runTime, this.order);
        }
    }

    execute()
    {
        this._callback.execute(this.targetNode);
    }
}
