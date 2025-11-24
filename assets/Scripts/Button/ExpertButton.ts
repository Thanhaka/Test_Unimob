import {ExpertComponent} from "../Component/ExpertComponent";
import {ClickEventHelper} from "../Component/ClickEventHelper";
import EventTouch = cc.Event.EventTouch;
import {CallbackMaster} from "../Callback/CallbackMaster";
import EventHandler = cc.Component.EventHandler;

const {ccclass, property} = cc._decorator;

@ccclass
export default class ExpertButton extends ClickEventHelper
{
    _log: string = "[CustomEventHandler] Log: ";
    @property(
        {
            type: EventHandler
        }
    )
    events: EventHandler[] = []

    protected init()
    {
    }

    preException(): void
    {
    }

    onMouseDown(event: EventTouch)
    {
    }

    onMouseMove(event)
    {
    }

    onMouseUp(event)
    {
        this.reset();
    }

    reset()
    {
    }
}
