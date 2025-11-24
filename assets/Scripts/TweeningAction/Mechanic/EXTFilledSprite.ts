import { ByTo } from "../../Component/ENUM";
import { ExpertComponent } from "../../Component/ExpertComponent";
import { e_gfm_reg } from "../../Support/Decorators";
import { game_support } from "../../Support/GameSupport";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTFilledSprite')
export default class EXTFilledSprite extends EXTObject 
{
    _descripton: string = "Twenning the `Fill Range` of a `Sprite Component`. This automatically make the sprite to be `Filled` Type.";

    @property(
        {
            type: cc.Sprite,
            tooltip: "The target `Sprite` Component."
        }
    )
    sprite: cc.Sprite = null;

    @property(
        {
            type: cc.Enum(cc.Sprite.FillType)
        }
    )
    fill_type: cc.Sprite.FillType = cc.Sprite.FillType.HORIZONTAL;

    @property(
        {
            type: cc.Vec2,
            visible() {return this.fill_type === cc.Sprite.FillType.RADIAL}
        }
    )
    fill_center: cc.Vec2 = cc.v2(0, 0);

    @property(
        {
            min: -1,
            max: 1
        }
    )
    fill_start: number = 0;

    @property(
        {
            max: 1,
            min: -1,

        }
    )
    target: number = 1;

    @property(
        {
            override: true,
            min: 0
        }
    )
    duration: number = 0.5;

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        let node = game_support.getTargetFromTween(action);
        if(!this.sprite) this.sprite = node.getComponent(cc.Sprite);
        if(!this.sprite)
        {
            supporter.error("[EXTFilledSprite] Error: The `Sprite` can not be null. At: ", node);
        }

        this.sprite_settup();

        action.call( () =>
        {
            cc.tween(this.sprite).to(this.duration, {fillRange: this.target}).start();
        })

        return action;   
    }

    sprite_settup()
    {
        this.sprite.type = cc.Sprite.Type.FILLED;

        this.sprite.fillType = this.fill_type;
        this.sprite.fillCenter = this.fill_center;
        this.sprite.fillStart = this.fill_start;
    }
}
