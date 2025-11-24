import { AnimationHelper } from "../../ObjectEventHandler/OEHAnim3D";
import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";
import TweeningComponent from "../TweeningComponnet";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_ExtO_S_)
@ccclass('EXT3DChaining')
export default class EXT3DChaining extends EXTObject
{
    @property(
        {
            type: cc.SkeletonAnimation
        }
    )
    skeleton: cc.SkeletonAnimation = null;

    @property( 
        {
            type: [AnimationHelper]
        }
    )
    animation: AnimationHelper[] = [];

    @property(
        {
            override: true,
            visible() {return false;}
        }
    )
    duration: number = 0;;

    @property(
        {
            tooltip: "The target binder to execute the `Scheduler`.",
            type: TweeningComponent,
        }
    )
    binder: TweeningComponent = null

    _descripton: string = "Changing the animation of 3d Object.";

    _gen(action: cc.Tween<any>): cc.Tween<any>
    {
        for(const ret of this.animation)
        {
            this.skeleton.addClip(ret.animation, ret.name);
        }

        action.call( () =>
        {
            this.triggerer(0);
        })

        return action;
    }

    triggerer(index: number)
    {
        if(index >= this.animation.length) return;
        this.skeleton.play(this.animation[index].name);

        let duration = this.animation[index].animation.duration;

        this.binder.scheduleOnce( () =>
        {
            this.triggerer(index + 1);
        },
        duration - 0.05)

    }
}
