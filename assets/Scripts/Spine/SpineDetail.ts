import { WizzardCore } from "../Wizzard/WizzardCore";

const {ccclass, property} = cc._decorator;

@ccclass('SpineDetailHelper')
export class SpineDetailHelper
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

    @property(
        {
            tooltip: "The true duration of the animation. This = `duration / time_scale`."
        }
    )
    true_duration: number = 0;

    public static create(name: string, duration: number, scale: number)
    {
        let ret = new SpineDetailHelper();
        ret.name = name;
        ret.duration = duration;
        ret.true_duration = duration/scale;
        return ret;
    }
}

@ccclass
export default class SpineDetail extends cc.Component 
{
    protected onLoad(): void 
    {
        this.destroy();    
    }
    @property(sp.Skeleton)
    _spine_!: sp.Skeleton;

    @property(sp.Skeleton)
    get spine(): sp.Skeleton { return this._spine_; }
    set spine(v: sp.Skeleton) { this._spine_ = v; }  

    @property([SpineDetailHelper])
    _spines_: SpineDetailHelper[] = [];
    @property(
        {
            type: [SpineDetailHelper],
            readonly: true
        }
    )
    get spines()
    {
        if(this._spines_) this._gen_detail();
        return this._spines_;
    }

    _gen_detail()
    {
        const sl = this._spine_.timeScale;
        const ret = this._spine_.skeletonData.getRuntimeData().animations;
        if(ret.length <= 0) return;
        this._spines_ = [];
        for(const temp of ret)
        {
            this._spines_.push(SpineDetailHelper.create(temp.name, temp.duration, sl));
        }
    }
}
