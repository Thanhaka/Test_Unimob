import {ExpertComponent} from "../Component/ExpertComponent";
import executeInEditMode = cc._decorator.executeInEditMode;
import requireComponent = cc._decorator.requireComponent;

const {ccclass, property} = cc._decorator;

@ccclass
@executeInEditMode()
@requireComponent(cc.Graphics)
export default class GPCircle extends ExpertComponent
{
    public setup(radius: number = 10, isFill: boolean = false, doClean: boolean = false, offset: cc.Vec2 = cc.v2(0,0))
    {
        this.rad = radius;
        this.isFill = isFill;
        this.offset = offset;
        this.removeOnPreviewMode = doClean;
        return true;
    }
    preException(): void
    {
    }

    private graphic: cc.Graphics = null;

    @property(
        {
            min: 0,
            displayName: "Radius"
        }
    )
    private rad: number = 10;

    @property()
    private isFill: boolean = false;

    @property(
        {
            type: cc.Vec2
        }
    )
    private offset: cc.Vec2 = cc.v2(0,0)

    @property()
    private removeOnPreviewMode: boolean = false;

    protected init()
    {
        this.graphic = this.node.getComponent(cc.Graphics);
        this.node.setContentSize(this.rad*2, this.rad*2);
        if(CC_EDITOR)
        {
        }
        else
        {
            if(this.removeOnPreviewMode) this.graphic.clear();
        }
    }

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            if(this.graphic)
            {
                this.graphic.clear();
                this.graphic.circle(this.offset.x,this.offset.y, this.rad);
                this.graphic.stroke();
                if(this.isFill) this.graphic.fill();
            }
        }
    }

    public _fast_setup_api(rad: number, isFill: boolean, removeOnPreviewMode = true, offset: cc.Vec2 = cc.Vec2.ZERO)
    {
        this.rad = rad; 
        this.isFill = isFill; 
        this.removeOnPreviewMode = removeOnPreviewMode;
        this.offset = offset;
    }
}
