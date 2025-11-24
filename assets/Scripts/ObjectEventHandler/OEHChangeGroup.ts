import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";
import {game_constant} from "../Config/GameConstant";
import {group_config} from "../Config/GameConfig";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHChangeGroup')
@ccclass('OEHChangeGroup')
export default class OEHChangeGroup extends ObjectEventHandler
{
    @property(

    )
    group: string = group_config.DEFAULT;

    @property(
        {

        }
    )
    isChangeSelf: boolean = false;

    init()
    {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        if(this.isChangeSelf)
        {
            this._grandpa.group = this.group;
            this._grandpa.getComponent(cc.PhysicsCollider).apply();
        } 
        other.group = this.group;
        other.getComponent(cc.PhysicsCollider).apply();
    }

    onEnter() {
    }

    preException(): void {
    }

    updater(dt: number) {
    }
}
