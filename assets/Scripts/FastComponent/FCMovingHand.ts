import {FastComponent} from "../Component/FastComponent";
import GPCircle from "../Graphics/GPCircle";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Custom Animation/MovingHand')
export default class FCMovingHand extends FastComponent 
{
    @property()
    duration: number = 0.5;

    @property( 
        {
            type: cc.Vec2
        }
    )
    start_p: cc.Vec2 = cc.v2(0,0);

    @property( 
        {
            type: cc.Vec2
        }
    )
    end_p: cc.Vec2 = cc.v2(0,0);

    @property(
        {

        }
    )
    enable_helper: boolean = false;

    @property(
        {
            type: cc.Node,
            visible() {return this.enable_helper}
        }
    )
    start_n: cc.Node = null;

    @property(
        {
            type: cc.Node,
            visible() {return this.enable_helper}
        }
    )
    end_n: cc.Node = null;

    @property()
    delay_tween_time: number =0;

    protected mechanic() {
        cc.tween(this.node)
            .repeatForever(cc.tween(this.node)
                .delay(this.delay_tween_time)
                .to(this.duration, {x: this.end_p.x, y: this.end_p.y})
                .delay(this.delay_tween_time)
                .to(this.duration, {x: this.start_p.x, y: this.start_p.y})
                .start())
            .start()
    }

    preException(): void 
    {
    }

    protected updater(dt: number) 
    {
        
        if(this.enable_helper)
        {
            this._init_helper();
            this._sync();
            this.node.setPosition(this.start_p)
        }
        else 
        {
            this.node.x = 0;
            this.node.y = 0;
            this.node.angle = 0;
        }
        
    }

    init()
    {
        if(!CC_EDITOR)
        {
            this.start_n.removeFromParent(true);
            this.end_n.removeFromParent(true);
        }
    }
    _init_helper()
    {
        if(!this.start_n) this.start_n = this._init_node("START")
        if(!this.end_n) this.end_n = this._init_node("END")
    }

    _init_node(name: string)
    {
        let node = new cc.Node(name);
        let c = node.addComponent(GPCircle);
        c._fast_setup_api(15, true, true);
        node.setContentSize(30,30);
        this.node.parent.addChild(node);
        return node;
    }

    _sync()
    {
        this.start_p = this.node.parent.convertToNodeSpaceAR(this.start_n.convertToWorldSpaceAR(cc.v2(0,0)));
        this.end_p = this.node.parent.convertToNodeSpaceAR(this.end_n.convertToWorldSpaceAR(cc.v2(0,0)));
    }
}
