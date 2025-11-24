import {ExpertComponent} from "./ExpertComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export abstract class ClickEventHelper extends ExpertComponent
{
    protected onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_START, this.onMouseDown, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.onMouseMove.bind(this));
        this.node.on(cc.Node.EventType.MOUSE_DOWN, this.onMouseDown.bind(this));
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this.onMouseUp.bind(this));
        this.node.on(cc.Node.EventType.TOUCH_END, this.onMouseUp.bind(this));
    }

    protected onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_START, this.onMouseDown.bind(this));
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this.onMouseMove.bind(this));
        this.node.off(cc.Node.EventType.MOUSE_DOWN, this.onMouseDown.bind(this));
        this.node.off(cc.Node.EventType.TOUCH_CANCEL, this.onMouseUp.bind(this));
        this.node.off(cc.Node.EventType.TOUCH_END, this.onMouseUp.bind(this));
    }

    abstract onMouseDown(event);
    abstract onMouseMove(event);
    abstract onMouseUp(event);
}
