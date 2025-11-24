import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChainSprite')
export default class EXTChainSprite extends EXTObject
{
    @property(
        {
            visible() {return false},
            override: true
        }
    )
    duration: number = 0;

    @property(cc.Sprite)
    target: cc.Sprite = null;

    @property(cc.SpriteFrame)
    newSprite: cc.SpriteFrame = null;

    @property()
    NULL: string = "-----------------------------------------------------------------------------------------------------------------------"

    @property(
        {
            readonly: true,
            visible() {return !!this.MSG}
        }
    )
    MSG: string = "";

    _descripton: string = "Change the target skin of a spine skeleton.";
    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call( () =>
        {
            this.target.spriteFrame = this.newSprite;
        })
        return action;
    }

    e_update(dt: number): void 
    {
       
    }
}
