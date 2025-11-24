import {ExpertComponent} from "../Component/ExpertComponent";
import executeInEditMode = cc._decorator.executeInEditMode;
import requireComponent = cc._decorator.requireComponent;
import GPCircle from "./GPCircle";
import PhysicsPolygonCollider = cc.PhysicsPolygonCollider;
import {GPCore} from "./Core/GPCore";

const {ccclass, property} = cc._decorator;

@ccclass
export default class GPBezier extends GPCore
{
    preException(): void
    {

    }

    @property(
        {

        }
    )
    private viewFullDetails: boolean = true;

    @property(
        {
            type: cc.Node,
            displayName: "Start Point",
            visible() { return this.viewFullDetails; }
        }
    )
    private p0: cc.Node = null;

    @property(
        {
            type: cc.Node,
            displayName: "End Point",
            visible() { return this.viewFullDetails; }
        }
    )
    private p1: cc.Node = null;

    @property(
        {
            type: cc.Node,
            displayName: "Mid Point",
            visible() { return this.viewFullDetails; }
        }
    )
    private p2: cc.Node = null;


    @property(
        {
            visible()
            {
                return !this.isReady();
            }
        }
    )
    private smartPoint: boolean = false;

    @property(
        {

        }
    )
    private cleanView: boolean = false;

    @property(
        {

        }
    )
    private addPhysic: boolean = false;

    @property(
        {
            min: 0.01, max: 1,
            visible()
            {
                return this.addPhysic;
            }
        }
    )
    private physicJump: number = 0.025;

    @property(
        {
            visible()
            {
                return this.addPhysic;
            }
        }
    )
    private refreshPhysic: boolean = false

    protected isReady()
    {
        return !!(this.graphics && this.p0 && this.p1 && this.p2);
    }

    init()
    {
        super.init();
        if(CC_EDITOR)
        {
        }
        else
        {
            this.cleanDraw();
        }
    }

    protected editorUpdate()
    {
        if(this.smartPoint)
        {
            this.smartPoint = false;
            this.genPoints();
        }
    }

    protected readyUpdate()
    {
        this.draw();
        this.cleanViewPoint();
        this.generatePhysic();
    }

    private cleanDraw()
    {
        this.draw()
        this.p0.removeFromParent(true);
        this.p1.removeFromParent(true);
        this.p2.removeFromParent(true);
    }

    protected genPoints()
    {
        this.p0 = this.genNode("StartPoint", cc.Color.RED);
        this.p1 = this.genNode("EndPoint", cc.Color.RED);
        this.p2 = this.genNode("MidPoint", cc.Color.WHITE);
        this.viewFullDetails = false;
    }

    protected cleanViewPoint()
    {
        this.draw()
        this.p0.active = !this.cleanView;
        this.p1.active = !this.cleanView;
        this.p2.active = !this.cleanView;
    }

    private draw()
    {
        this.graphics.clear();
        this.graphics.moveTo(this.p0.x,this.p0.y)
        this.graphics.bezierCurveTo(this.p0.x, this.p0.y, this.p2.x, this.p2.y, this.p1.x, this.p1.y);
        this.graphics.stroke()
    }

    protected generatePhysic()
    {
        if(this.addPhysic)
        {
            let physic = this.node.getComponent(cc.PhysicsChainCollider)
            if(!physic)
            {
                physic = this.node.addComponent(cc.PhysicsChainCollider);
            }
            else
            {
                if(this.refreshPhysic)
                {
                    physic.points = [];

                    for(let t = 0; t <= 1; t += this.physicJump)
                    {
                        physic.points.push(this.quadraticBezierCurves(t));
                    }
                    if(physic.points.length > 70) this.refreshPhysic = false;
                }
            }
        }
    }

    private quadraticBezierCurves(t: number)
    {
        const temp = 1 - t;
        let x = temp * temp * this.p0.x + 2 * temp * t * this.p2.x + t * t *this.p1.x;
        let y = temp * temp * this.p0.y + 2 * temp * t * this.p2.y + t * t *this.p1.y;
        return cc.v2(x, y);
    }

    private linearInterpolantBezierCurves(t: number)
    {
        const temp = 1 - t;
        let x = this.p2.x + temp * temp  * (this.p0.x - this.p2.x) + t * t * (this.p1.x - this.p2.x);
        let y = this.p2.y + temp * temp * (this.p0.y - this.p2.y) + t * t * (this.p1.y - this.p2.y);
        return cc.v2(x,y)
    }

    //private cubicBezierCurves(t: number)
    //{
    //    const temp = 1 - t;
    //    let x = Math.pow(temp, 3) * this.p0.x + 3 * temp * t * this.p2.x + 3 * temp * t * t * t//his.p1.x + t * t * t * this.
    //}
}
