// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHSelfInactive')
@ccclass('OEHSelfInactive')
export default class OEHSelfInactive extends ObjectEventHandler
{
    init()
    {
    }
    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        this._grandpa.active = false;
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
