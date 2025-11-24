import { oeh_reg } from "../Support/Decorators";
import { supporter } from "../Support/Support";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

@oeh_reg('OEHPlayAnim3DInFrame')
@ccclass('OEHPlayAnim3DInFrame')
export default class OEHPlayAnim3DInFrame extends ObjectEventHandler
{
    @property(cc.SkeletonAnimation)
    skeleton: cc.SkeletonAnimation = null;

    @property({
        type: cc.SkeletonAnimationClip,

    })
    animation: cc.SkeletonAnimationClip = null;

    @property( 
        {
            min: 0,
            type: cc.Integer
        }
    )
    start_frame: number = 0;

    @property( 
        {
            min: 0,
            type: cc.Integer
        }
    )
    end_frame: number = 30;



    init()
    {

    }

    public how_i_work: string;
    onEnter() 
    {

    }

    updater(dt: number) 
    {

    }

    mechanic(other: cc.Node) 
    {
        let name = supporter.GenerateUUID();
        this.skeleton.addClip(this.animation, name);
        cc.tween(this.skeleton)
            .repeatForever(
                cc.tween(this.skeleton)
                .delay(this.end_frame - this.start_frame)
                .call( () =>
                {
                    this.skeleton.play(name, this.start_frame);
                })
                .start()
            )
            .start();
    }
    
    EUpdate(dt: number) 
    {
        if(this.end_frame <= this.start_frame)
        {
            this.end_frame = this.start_frame + 1;
        }
    }

    preException(): void 
    {

    }

}
