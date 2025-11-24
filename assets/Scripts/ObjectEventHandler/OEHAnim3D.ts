import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";
const { ccclass, property } = cc._decorator;

@ccclass("AnimationHelper")
export class AnimationHelper
{
    @property(
        {

        }
    )
    name: string = "";

    @property({
        type: cc.SkeletonAnimationClip,

    })
    animation: cc.SkeletonAnimationClip = null;
}

@oeh_reg("Anim3D")
@ccclass("Anim3D")
export default class Anim3D extends ObjectEventHandler 
{
    @property(cc.SkeletonAnimation)
    skeleton: cc.SkeletonAnimation = null;

    @property({
        type: [AnimationHelper],

    })
    animation: AnimationHelper[] = [];

    onEnter() 
    {
        for(const ret of this.animation)
        {
            this.skeleton.addClip(ret.animation, ret.name);
        }
    }

    updater(dt: number) {
    }
    

    mechanic(other: cc.Node) 
    {
        this.triggerer(0);
    }

    triggerer(index: number)
    {
        if(index >= this.animation.length) return;
        this.skeleton.play(this.animation[index].name);

        let duration = this.animation[index].animation.duration;
        this._parent.scheduleOnce( 
            () => {
                this.triggerer(index + 1);
            },
            (duration - 0.05)
        )
    }

    EUpdate(dt: number) 
    {

    }

    
    preException(): void {
    }

    public how_i_work: string;

    init() {

    };


}
