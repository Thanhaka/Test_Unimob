// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, } = cc._decorator;

@ccclass
export default class FCDestroyTarget extends FastComponent 
{
    @property(
        {
            type: [cc.Node]
        }
    )
    target: cc.Node[] = [];
    protected mechanic() 
    {
        for(const ret of this.target)
        {
            ret.destroy();
        }
    }

    preException(): void {
    }
}
