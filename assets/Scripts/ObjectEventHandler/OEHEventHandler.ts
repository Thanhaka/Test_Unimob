import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import EventHandler = cc.Component.EventHandler;

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHEventHandler')
@ccclass('OEHEventHandler')
export default class OEHEventHandler extends ObjectEventHandler
{
    @property(
        {
            type: [EventHandler]
        }
    )
    events: EventHandler[] = []

    init() {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        for(const ret of this.events)
        {
            ret.emit([])
        }
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
