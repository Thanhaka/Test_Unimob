import { scheduler } from "timers/promises";
import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";
import { EXTSPAnimHelper } from "./EXTChainSpAnim";

const {ccclass, property} = cc._decorator;

@ccclass('EXTSPAnimRandomHelper')
export class EXTSPAnimRandomHelper{
    @property({
        type: [cc.String]
    })
    _anims: string[] =[];
    get anims(){return this._anims};
    set anims(value: string[]){
        this._anims=value;
    }

    @property({
        min:0,
    })
    time_scale: number= 1.0;

    @property({
        type: Number,    
    })
    _anims_duration: number = 0;
    @property({
        type: Number,
    })
    get anims_duration_(){
        return this._anims_duration;
    }
    set anims_duration_(value: number){
        this._anims_duration = value;
        Editor.log("aaaa")
    }

}




@e_gfm_reg(_ExtO_S_)
@ccclass('EXTRandomSpAnim')
export default class EXTRandomSpAnim extends EXTObject {
    
    @property({
        visible() {
            return false;
        },
        override: true,
    })
    duration: number = 0;
    
    _descripton: string = "Random anim with mix anim and loop anim";

    @property(
        {
            type: sp.Skeleton
        }
    )
    _target: sp.Skeleton = null;
    @property(sp.Skeleton)
    get target(){return this._target};
    set target(value: sp.Skeleton){
        this._target = value;
        this.set_target(value);
    } 
    set_target(data: sp.Skeleton){
        setTimeout(()=>{
            this.enable_helper = !!data;
        },1000);
    }

    @property()
    _enable_helper_: boolean = false;

    @property({
        visible() {
            return this.target;
        },
    })
    get enable_helper() {return this._enable_helper_}
    set enable_helper(v: boolean){
        this._enable_helper_ = v;
        if(v){
            this.UpdateList();
        }
    }

    @property({
        type: [EXTSPAnimHelper],
        visible() {
            return this._enable_helper_;
        },
        readonly: true
    })
    arr: EXTSPAnimHelper[] = [];

    @property({
        displayName: "-------------------------",
        readonly: true,
        visible() {
            return this.enable_helper;
        },
    })
    NULL: string= "-----------------------------------------------------------------------------------------------------------------"

    @property({
        type: [EXTSPAnimRandomHelper]
    })
    _animations_: EXTSPAnimRandomHelper[] = [];
    @property([EXTSPAnimRandomHelper])
    get animations(){
        return this._animations_;
    }
    set animations(value: EXTSPAnimRandomHelper[]){
        this._animations_ = value;
        this.Checker();
    }

    Checker(){
        for(const ret of this.animations){
            for(let ret1 of ret.anims){
                if(!supporter.is_deep_contain<EXTSPAnimHelper, string>( ret1, this.arr, "name")){
                    this.MSG = "THE ANIMATION: `" + ret + "` DOES NOT EXIST!";
                }
            }

        }
    }


    UpdateList(){
        if(!this.target) return;
        const u = this.target.skeletonData.getRuntimeData().animations;
        if(u.length != this.arr.length){
            let ret: EXTSPAnimHelper[]= [];
            this.target.skeletonData.getRuntimeData().animations.forEach(value =>{
                ret.push(EXTSPAnimHelper.create(value.name, value.duration));
            }) 
            this.arr = ret;
        }
    }

    @property()
    is_loop: boolean = false;

    @property({

    })
    loop_at_end: boolean = true;

    @property({
        min: 0
    })
    time_scale: number = 1.0;

    @property({
        readonly: true,
        visible() {
            return !!this.MSG
        },
    })
    MSG: string = "";

    _gen(action: cc.Tween<any>): cc.Tween<any>{
        action.call(this.do.bind(this))
        return action;
    }

    do(){
        if(this.is_loop){
            let random = supporter.RandomInt(0, this.animations.length-1);
            // run anims[random]
            let ret = this.animations[random];
            let duration =0;
            this.target.timeScale = ret.time_scale;
            if(ret.anims.length >= 2){
                this.target.setAnimation(0, ret.anims[0], false);
                duration += this.calcu_duration(ret.anims[0], this.arr);
                for(let i =1; i< ret.anims.length; i++){
                    this.target.addAnimation(0, ret.anims[i], false);
                    duration += this.calcu_duration(ret.anims[i], this.arr);
                }
                ret.anims_duration_ = duration;
            }
            else{
                this.target.setAnimation(0, ret.anims[0], false);
                ret.anims_duration_ = this.calcu_duration(ret.anims[0], this.arr);
            }
            cc.tween()
                .delay(ret.anims_duration_)
                .call(()=>{
                    this.do();
                })
        }
        else{
            let random = supporter.RandomInt(0, this.animations.length-1);
            // run anims[random]
            let ret = this.animations[random];
            let duration =0;
            this.target.timeScale = ret.time_scale;
            if(ret.anims.length >= 2){
                this.target.setAnimation(0, ret.anims[0], false);
                duration += this.calcu_duration(ret.anims[0], this.arr);
                for(let i =1; i< ret.anims.length; i++){
                    this.target.addAnimation(0, ret.anims[i], false);
                    duration += this.calcu_duration(ret.anims[i], this.arr);
                }
                ret.anims_duration_ = duration;
            }
            else{
                this.target.setAnimation(0, ret.anims[0], false);
                ret.anims_duration_ = this.calcu_duration(ret.anims[0], this.arr);
            }
        }
    }

    calcu_duration(anim, arr: EXTSPAnimHelper[]): number{
        let duration =0;
        arr.forEach(element => {
            if(anim === element.name)
            duration = element.duration;
        });
        return duration;

    }
}
