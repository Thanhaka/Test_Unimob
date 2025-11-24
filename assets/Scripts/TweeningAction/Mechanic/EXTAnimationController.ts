import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTAnimationController')
export default class EXTAnimationController extends EXTObject
{
    _descripton: string = "Controll the `Animoation` component.";

    @property(
        {
            min: 0,
            override: true,
            visible: false
        }
    )
    duration: number = 0;

    @property(
        {
            visible() {return this._animation}
        }
    )
    enable_helper: boolean = false;

    @property()
    _animation: cc.Animation = null;

    @property(
        {
            type: cc.Animation
        }
    )
    set animation(v: cc.Animation)
    {
        this._animation = v;
        if(!v) this.enable_helper = false;
        this.load_anim_name_list();
        
    }

    get animation()
    {
        return this._animation;
    }

    @property()
    _animation_name_list: string[] = [];

    @property(
        {
            type: [String],
            readonly: true,
            visible() {return this.enable_helper}
        }
    )
    get animation_name_list()
    {
        return this._animation_name_list;
    }

    @property(
        {
            readonly: true,
            visible() {return this.enable_helper}
        }
    )
    nulll: string = '----------------------------------------------------------------';

    @property()
    _select_anim: string = "";

    @property(
        {
            visible() {return this._animation}
        }
    )
    set select_anim(value: string)
    {
        this._select_anim = value;

        this.reload_anim_name_list();   
    }

    get select_anim(): string
    {
        return this._select_anim;
    }

    protected _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(() => 
        {
            this._animation.play(this._select_anim)
            console.log(this._animation);
        })
        return action;
    }

    load_anim_name_list(): void
    {
        this._animation_name_list = [];

        for(const ret of this._animation.getClips())
        {
            this._animation_name_list.push(ret.name);
        }
    }

    reload_anim_name_list(): void
    {
        if(!this._select_anim) { this.load_anim_name_list(); return; }
        this._animation_name_list = supporter.onlyContainChar(this._select_anim, this._animation_name_list);
    }
}
