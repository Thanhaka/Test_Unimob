import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@ccclass('EXTSPAnimHelper')
export class EXTSPAnimHelper
{
    @property(
        {
            type: String,
            readonly: true,
        }
    )
    name: string = "";

    @property(
        {
            readonly: true,
        }
    )
    duration: number = 0;

    static create(name: string, duration: number): EXTSPAnimHelper
    {
        let ret = new EXTSPAnimHelper();
        ret.name = name;
        ret.duration = duration;
        return ret;
    }
}

@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChainSpAnim')
export default class EXTChainSpAnim extends EXTObject
{
    @property(
        {
            visible() {return false},
            override: true
        }
    )
    duration: number = 0;

    _descripton: string = "Change a chain of animations for a certain skeleton.";

    @property(
        {
            type: sp.Skeleton
        }
    )
    target: sp.Skeleton = null;

    @property()
    _enable_helper_: boolean = false;
    @property(
        {
            visible() {return this.target;}
        }
    )
    get enable_helper() {return this._enable_helper_;}
    set enable_helper(v: boolean)
    {
        this._enable_helper_ = v;
        if(v)
        {
            this.update_list();
        }
    }

    @property(
        {
            type: [EXTSPAnimHelper],
            visible() {return this._enable_helper_;},
            readonly: true
        }
    )
    arr: EXTSPAnimHelper[] = [];

    update_list()
    {
        if(!this.target) return;
        
        const u = this.target.skeletonData.getRuntimeData().animations;
        if(u.length != this.arr.length) 
        {
            let ret: EXTSPAnimHelper[] = [];
            this.target.skeletonData.getRuntimeData().animations.forEach( value => 
                {
                    ret.push(EXTSPAnimHelper.create(value.name, value.duration));
                });

            this.arr = ret;
        }
    }

    @property(
        {
            displayName: "----------------------",
            readonly: true,
            visible() {return this.enable_helper;}
        }
    )
    NULL: string = "-----------------------------------------------------------------------------------------------------------------------"


    @property([String])
    _animations_: string[] = [];
    @property([String])
    get animations() 
    {
        return this._animations_;
    }
    set animations(value: string[])
    {
        this._animations_ = value;
        this.checker();
    }

    checker()
    {
        for(const ret of this.animations)
        {
            if(!supporter.is_deep_contain<EXTSPAnimHelper, string>(ret, this.arr, "name"))
            {
                this.MSG = "THE ANIMATION: `" + ret + "` DOES NOT EXIST!";
                return;
            }
            else this.MSG = "";
        }
    }

    @property(
        {

        }
    )
    loop_at_end: boolean = true;

    @property(
        {
            min: 0
        }
    )
    time_scale: number = 1.0;

    @property(
        {
            readonly: true,
            visible() {return !!this.MSG}
        }
    )
    MSG: string = "";

    _gen(action: cc.Tween<any>): cc.Tween<any> 
    {
        action.call(this.do.bind(this))
        return action;
    }

    do()
    {
        this.target.timeScale = this.time_scale;
        if(this.animations.length >= 2)
        {
            this.target.setAnimation(0, this.animations[0], false);
            for(let i = 1; i < this.animations.length; i++)
            {
                if(i === this.animations.length - 1 && this.loop_at_end) this.target.addAnimation(0, this.animations[i], true);
                else this.target.addAnimation(0, this.animations[i], false);
            }
        }
        else
        {
            this.target.setAnimation(0, this.animations[0], this.loop_at_end);
        }
    }

}
