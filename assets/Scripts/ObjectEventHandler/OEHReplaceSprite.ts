import {ObjectEventHandler} from "./Core/ObjectEventHandler";
import {oeh_reg} from "../Support/Decorators";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHReplaceSprite')
@ccclass('OEHReplaceSprite')
export default class OEHReplaceSprite extends ObjectEventHandler
{
    @property(
        {
            type: cc.SpriteFrame
        }
    )
    targetSprite: cc.SpriteFrame = null;

    _sprite: cc.Sprite = null;

    init()
    {
    }

    how_i_work: string;

    EUpdate(dt: number) {
    }

    mechanic(other: cc.Node)
    {
        this._sprite.spriteFrame = this.targetSprite;
    }

    onEnter()
    {
        this._sprite = this._grandpa.getComponent(cc.Sprite);
    }

    preException(): void
    {
        this.assert(!!this._sprite, "This OEH: " + this._name + " require `cc.Sprite` component.")
    }

    updater(dt: number) {
    }
}
