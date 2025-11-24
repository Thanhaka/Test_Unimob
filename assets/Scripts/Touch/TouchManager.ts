import {ClickEventHelper} from "../Component/ClickEventHelper";
import executeInEditMode = cc._decorator.executeInEditMode;
import {game_constant} from "../Config/GameConstant";
import SyncPosition from "../Sync/SyncPosition";
import {WorldCam} from "./WorldCam";

const { ccclass, property } = cc._decorator;

const TRAIL = 'Trail';

@ccclass('TrailParticleHelper')
export class TrailParticleHelper
{
    _action_: cc.Tween<cc.ParticleSystem>;
    @property(cc.ParticleSystem)
    _target_: cc.ParticleSystem
    @property(
        {
            type: cc.ParticleSystem
        }
    )
    get target(): cc.ParticleSystem { return this._target_ }
    set target(data: cc.ParticleSystem) 
    {
        this._target_ = data;
        if(!!data) {
            this._ssize_.x = data.startSize;
            this._ssize_.y = data.startSizeVar;

            this._esize_.x = data.endSize;
            this._esize_.y = data.endSizeVar;
        }
    }

    action(duration: number)
    {
        this._action_ = cc.tween(this._target_).to(duration, { startSize: 0, startSizeVar: 0, endSize: 0, endSizeVar: 0 }).start();
    }

    reset()
    {
        if(!this._action_) return;
        this._action_.stop();
        this._target_.startSize = this._ssize_.x;
        this._target_.startSizeVar = this._ssize_.y;
        this._target_.endSize = this._esize_.x;
        this._target_.endSizeVar = this._esize_.y;
    }
 
    @property()
    _ssize_: cc.Vec2 = cc.v2();
    @property()
    _esize_: cc.Vec2 = cc.v2();
}

@ccclass
@executeInEditMode()
export class TouchManager extends ClickEventHelper
{
    _log: string = "[TouchManager] Log: ";

    preException(): void {  }

    antiDuplicate = true;

    //@property(cc.Node)
    _touchCollision: cc.Node = null;
    _moving: boolean = false;
    @property(cc.Node)
    _trail_: cc.Node = null;

    @property(
        {
            tooltip: "The touch size of the touch collision",
            min: 0
        }
    )
    touchRad: number = 12.5;

    @property()
    _enable_trail_: boolean = false;
    @property()
    get enable_trail() { return this._enable_trail_ }
    set enable_trail(value: boolean)
    {
        this._enable_trail_ = value;
        if( value ) this.create_trail();
        else {
            if(!!this._trail_) {
                this._trail_.removeFromParent(true)
                this._trail_ = null;
            }
        }
    }

    @property(
        {
            type: [TrailParticleHelper],
            visible() {
                return this._enable_trail_
            }
        }
    )
    arr_trails_particles: TrailParticleHelper[] = []

    @property(
        {
            min: 0,
            visible() {
                return this._enable_trail_
            }
        }
    )
    fade_trail_duration: number = 0;

    private create_trail()
    {
        this._trail_ = new cc.Node(TRAIL);
        cc.director.getScene().addChild(this._trail_);
        this._trail_.addComponent(cc.MotionStreak);
    }

    private static _instance: TouchManager = null;
    public static get instance() {
        return TouchManager._instance;
    }

    protected onLoad()
    {
        this.init()
        //this.touchCollision = this.node.getChildByName("Touch");
        TouchManager._instance = this;
    }

    init()
    {
        if(!CC_EDITOR)
        {
            this.initTouchCollision();
            this.init_trail();
        }
        this.initSize();
        //this.node.zIndex = 99999999;
    }

    init_trail()
    {
        if(!this._trail_) return;

        const sync = this._trail_.addComponent(SyncPosition);
        sync.target = this._touchCollision;
    }

    initSize()
    {
        this.node.setContentSize(game_constant.getVisibleSize(1.5, 1.5));
    }

    initTouchCollision()
    {
        this._touchCollision = new cc.Node();

        ///v Make this touch out of the screen. This make the touch not touching anything after entering the game.
        this._touchCollision.setPosition(cc.v2(-cc.winSize.width * 5, -cc.winSize.width * 5));

        ///v Add circle collision component to the node
        this._touchCollision.addComponent(cc.CircleCollider);

        ///v Set group to this touch node
        this._touchCollision.group = this.node.group;

        ///v Add this node to this component's node
        this.node.addChild(this._touchCollision);

        ///v Set up radius for this touch node
        this._touchCollision.getComponent(cc.CircleCollider).radius = this.touchRad;
    }

    protected onDestroy(): void {
        TouchManager._instance = null;
    }

    onMouseDown(event: any)
    {
        this._moving = true;
        this._touchCollision.active = true;
        this._touchCollision.position = this.node.convertToNodeSpaceAR(event.getLocation());
    }

    onMouseMove(event: any) {
        this.wake_trail();
        const cam = WorldCam.instance.main;
        let pos = cc.v2();

        if(!!cam) {
            pos = cam.node.getPosition();

            WorldCam.instance.bind_event( (cam_pos: cc.Vec3) => {
                const final_pos = event.getLocation().add(cam_pos);

                if (this._moving) this._touchCollision.position = this.node.convertToNodeSpaceAR(final_pos);
            })
        }

        const final_pos = event.getLocation().add(pos);

        if (this._moving) this._touchCollision.position = this.node.convertToNodeSpaceAR(final_pos);
    }

    onMouseUp()
    {
        this.sleep_trail();
        this.reset();
    }

    reset() {
        this._moving = false;
        this._touchCollision.active = false;
    }

    sleep_trail()
    {
        if(!this._trail_) return;
        cc.tween(this._trail_).to(this.fade_trail_duration, { opacity: 0 }).start();
        for(const ret of this.arr_trails_particles) ret.action(this.fade_trail_duration);
    }

    wake_trail()
    {
        if(!this._trail_) return;
        cc.Tween.stopAllByTarget(this._trail_);
        this._trail_.opacity = 255;
        for(const ret of this.arr_trails_particles) ret.reset();
    }

    disable()
    {
        this.node.active = false;
    }

    enable()
    {
        this.node.active = true;
    }

    turnOffInDuration(duration: number)
    {
        this.disable();
        if(duration > 0) this.scheduleOnce(this.enable.bind(this), duration)
    }

    protected update()
    {
        this.initSize()
        this.antiDuplicateFunction();
        this.antiAddNode()
    }

    protected antiDuplicateFunction()
    {
        if(CC_EDITOR)
        {
            let comps = this.node.getComponents(cc.Component);
            for (const ret of comps)
            {
                if (!(ret instanceof TouchManager))
                {
                    this.node.removeComponent(ret.constructor);
                    //this.quickLog("BLOCK ADD COMPONENT TO THIS NODE.")
                }
            }

            let duplicates = comps.filter(component => component !== this && component instanceof TouchManager);

            if (duplicates.length > 0)
            {
                for (let i = 0; i < duplicates.length; i++)
                {
                    this.node.removeComponent(duplicates[i].constructor);
                }
                //this.quickLog("DETECTED DUPLICATING TOUCH-MANAGER COMPONENT.")
            }
        }
    }

    protected antiAddNode()
    {
        if(CC_EDITOR)
        {
            if(this.node.childrenCount > 0)
            {
                this.node.removeAllChildren(true)
            }
        }

    }
}
