import {ExpertComponent} from "../../Component/ExpertComponent";
import {AudioId, group_config} from "../../Config/GameConfig";
import AudioPlayer from "../../Audio/AudioPlayer";
import executeInEditMode = cc._decorator.executeInEditMode;
import help = cc._decorator.help;
import Type = cc.Sprite.Type;
import requireComponent = cc._decorator.requireComponent;
import { ExpertEventHandler } from "../../Component/ExpertEventHandler";
import EndGameChecker from "../../EndGame/Core/EndGameChecker";
import { MainPinClickHelper, MainPinHelper } from "../../Component/ExtendObjects";

const {ccclass, property} = cc._decorator;

@ccclass
@executeInEditMode()
@requireComponent(cc.Sprite)
@help("https://github.com/TSernXGamee/RebuildMasterZ/blob/main/README.md")
export default class MainPin extends ExpertComponent
{

    @property(
        {

        }
    )
    viewFullDetails: boolean = false;

    @property(
        {
            type: cc.CircleCollider,
            readonly: true,
            visible() { return this.viewFullDetails; }
        }
    )
    circle_collider: cc.CircleCollider = null;

    @property(
        {
            type: cc.BoxCollider,
            readonly: true,
            visible() { return this.viewFullDetails; }
        }
    )
    box_collider: cc.BoxCollider = null;

    @property(
        {
            type: cc.PhysicsCircleCollider,
            readonly: true,
            visible() { return this.viewFullDetails; }
        }
    )
    physic_cc: cc.PhysicsCircleCollider = null;

    @property(
        {
            type: cc.PhysicsBoxCollider,
            readonly: true,
            visible() { return this.viewFullDetails; }
        }
    )
    physic_bc: cc.PhysicsBoxCollider = null;

    @property(
        {
            type: cc.Sprite,
            readonly: true,
            visible() { return this.viewFullDetails; }
        }
    )
    sprite: cc.Sprite = null;

    @property({readonly: true, type: cc.Size, visible(){return this.viewFullDetails;}})
    _temp: cc.Size = cc.size(0,0);

    @property({visible(){ return this.viewFullDetails;}})
    readme: string = "This node help you define the `Pin`.\nThe Node contains this component should be a child of a node, which will handle the `Position` and `Rotation`, not this node.";

    @property(
        {
            type: cc.Node
        }
    )
    glow: cc.Node = null;

    @property( 
        {
            type: MainPinHelper
        }
    )
    extend: MainPinHelper = new MainPinHelper();

    @property(
        {
            type: MainPinClickHelper
        }
    )
    clicker: MainPinClickHelper = new MainPinClickHelper();
    
    @property(
        {

        }
    )
    enable_pullpin_signal: boolean = true;

    _ret: cc.Vec2 = cc.v2(0,0);

/**
 * # ALL FUNCTIONS
 */

    preException(): void
    {

    }

    protected init()
    {
        if(CC_EDITOR)
        {
            this.ENodeInit();
            this.EPhysicInit();
            this.ESpriteInit();
            this.EGlowInit();
        }
        else
        {
            let x = this.node.parent.scaleX;
            let y = this.node.parent.scaleY;
            this.physic_bc.offset.x *= x/Math.abs(x);
            this.physic_bc.offset.y *= y/Math.abs(y);
            this.physic_cc.offset.x *= x/Math.abs(x);
            this.physic_cc.offset.y *= y/Math.abs(y);
            //this.glowGlowing()
        }
    }

    private glowGlowing()
    {
        cc.tween(this.glow)
            .repeat(this.extend.blinkTime, cc.tween(this.glow)
                .to(this.extend.durationEachBlink, {opacity: 0})
                .to(this.extend.durationEachBlink, {opacity: 255})
                .delay(this.extend.delayEachBlink)
                .start()
            )
            .start()
        cc.tween(this.glow)
            .delay(this.extend.blinkTime * (this.extend.delayEachBlink + this.extend.durationEachBlink * 2))
            .to(this.extend.durationEachBlink, {opacity: 0})
            .start()
    }

    private EPhysicInit()
    {
        let bcl = this.node.getComponent(cc.BoxCollider);
        let ccl = this.node.getComponent(cc.CircleCollider);
        let pbc = this.node.getComponent(cc.PhysicsBoxCollider);
        let pcc = this.node.getComponent(cc.PhysicsCircleCollider);

        if(!bcl) bcl = this.node.addComponent(cc.BoxCollider);
        if(!ccl) ccl = this.node.addComponent(cc.CircleCollider);
        if(!pbc) pbc = this.node.addComponent(cc.PhysicsBoxCollider);
        if(!pcc) pcc = this.node.addComponent(cc.PhysicsCircleCollider);
        
        let rb = this.getComponent(cc.RigidBody);
        rb.type = cc.RigidBodyType.Static;

        this.box_collider = bcl;
        this.circle_collider = ccl;
        this.physic_bc = pbc;
        this.physic_cc = pcc;
    }

    private ENodeInit()
    {
        this.clicker.targets[0] = group_config.TOUCH;
        this.node.anchorX = 1;
        this._temp = this.node.getContentSize();
        this._ret = this.node.getPosition();
    }

    private ESpriteInit()
    {
        if(!this.sprite) this.sprite = this.node.getComponent(cc.Sprite);
        this.sprite.type = Type.SLICED;
    }

    private EGlowInit()
    {
        if(!this.glow)
        {
            this.glow = new cc.Node("Glow");
            this.glow.addComponent(cc.Sprite);
            this.node.addChild(this.glow);
        }
    }

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.EPhysicUpdate();
            this.EGlowUpdate();
            this.ENodeUpdate();
        }
    }

    private ENodeUpdate()
    {
        this.node.x = 0;
        this.node.y = 0;
        this.node.angle = 0;
        let ret = this.node.getContentSize();
        if(ret.height != this._temp.height || ret.width != this._temp.width)
        {
            this.physic_bc.size.width = this.node.width - this.physic_cc.radius * 2;
            this.box_collider.size.width = this.physic_bc.size.width + 10;
            this._temp = ret;
            this.physic_bc.offset.x = -(this.physic_bc.size.width/2 + this.physic_cc.radius * 2);
        }
    }

    private EPhysicUpdate()
    {
        this.box_collider = this.node.getComponent(cc.BoxCollider);
        this.circle_collider = this.node.getComponent(cc.CircleCollider);

        this.physic_bc = this.node.getComponent(cc.PhysicsBoxCollider);
        this.physic_cc = this.node.getComponent(cc.PhysicsCircleCollider);

        this.box_collider.offset = this.physic_bc.offset;
        this.circle_collider.offset = this.physic_cc.offset;
    }

    private EGlowUpdate()
    {
        if(this.glow)
        {
            this.glow.anchorX = this.node.anchorX;
            this.glow.x = 0;
            this.glow.y = 0;
            this.glow.width = this.node.width;
            this.glow.height = this.node.height;
            this.glow.angle = 0;
            this.glow.getComponent(cc.Sprite).type = Type.SLICED;
        }
    }

    onCollisionEnter(other, self)
    {
        for(const ret of this.clicker.targets)
        {
            if(other.node.group === ret)
            {
                this.onClick();
                return;
            }
        }

        if(this.clicker.enableBlocking && other.node.group === this.node.group)
        {
            cc.Tween.stopAllByTarget(this.node);
            AudioPlayer.Instance.playAudio(this.clicker.blockingSFX, false, this.clicker.vol)
            cc.tween(this.node).to(0.5, {position: cc.v3(this._ret)}).call( () => {this._moving = false}).start();
            return;
        }
    }

    _dir: number = 1;
    _clicked: number = 0;
    _moving: boolean = false;
    onClick()
    {
        if(this.validSlide())
        {
            this.move();
            this.removeOnClick();
            this.poolPinDispatch();
            this.playSFX()
            this.emitEvents();
        }
    }

    poolPinDispatch()
    {
        if(!this.enable_pullpin_signal) return;
        EndGameChecker.getInstance().pullPinDispatch(this.node);
    }

    emitEvents()
    {
        for(const ret of this.clicker.clicked_events)
        {
            ret.execute();
        }
    }

    playSFX()
    {
        AudioPlayer.Instance.playAudio(this.clicker.onClickSFX, false, this.clicker.vol);
        cc.tween(this.node).delay(this.clicker.delayAfterClicking).call( () =>
        {
            AudioPlayer.Instance.playAudio(this.clicker.onMoveSFX, false, this.clicker.vol);
        }).start()
    }

    removeOnClick()
    {
        for(const ret of this.clicker.removes)
        {
            ret.removeFromParent(true);
        }
    }

    move()
    {
        this._moving = true;
        cc.tween(this.node)
            .by(this.extend.duration, {x: this._dir * this.extend.slider.x, y: this._dir * this.extend.slider.y})
            .call( () => { this._dir *= -1; this._moving = false })
            .start();
    }

    validSlide()
    {
        if(this._moving) return false;
        if(this.extend.clickTime <= 0) return true;
        return this._clicked < this.extend.clickTime;
    }
}
