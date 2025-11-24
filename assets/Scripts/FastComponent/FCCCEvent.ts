// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import {FastComponent} from "../Component/FastComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class FCCCEvent extends FastComponent 
{
    @property(
        {
            type: [cc.Component.EventHandler],
            tooltip: "Drag the node to get it event(callback) here."
        }
    )
    events: cc.Component.EventHandler[] = [];
    protected mechanic() 
    {
            for (const ret of this.events) {
                ret.emit([ret.handler, ret.customEventData])
            }
    }
    preException(): void {
    }
}
