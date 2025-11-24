import {global_callback} from "../Callback/GlobalCallback";
import {ExpertComponent} from "../Component/ExpertComponent";
import {supporter} from "../Support/Support";
import GameMaster, {gm} from "../Support/GameMaster";
import MraidOpener from "./MraidOpener";
import {game_support} from "../Support/GameSupport";
import {game_constant} from "../Config/GameConstant";
import AudioPlayer from "../Audio/AudioPlayer";
import { TouchManager } from "../Touch/TouchManager";

const {ccclass, property, menu, executeInEditMode} = cc._decorator;

export enum TargetPlatform
{
    APPLOVIN,
    MINTEGRAL,
    UNITY,
}

@ccclass('ErrorDetector')
export class ErrorDetector
{
    @property( { visible() { return !this.all_pass }, multiline: true } )
    get msg()
    {
        if(!GameMaster.getInstance()) return "No GAME-MASTER detected. \nPlease add `GAMEMASTER` Component to the `Main Canvas`";
        if(!MraidOpener.getInstance()) return "No MraidOpener detected. \nPlease add `MraidOpener` Component."
        return ""
    }

    get all_pass() 
    {
        return !this.msg;
    }
}

@ccclass('TransitionOption')
export class TransitionOption 
{
    @property({ tooltip: "Optional: Enable the Transition action. \nThis action will be executed after its `Loader` successfully loads its prefab." })
    do_transition: boolean = true;

    @property(
        {
            type: cc.Node,
            visible() { return this.do_transition },
            tooltip: "The node will be executed as a transition."
        }
    )
    transition!: cc.Node;

    @property({ min: 0,  visible() { return this.do_transition && !!this.transition }, tooltip: "The duration of the transition." })
    duration: number = 0.75;

    init()
    {
        if(!this.transition) return;

        this.transition.opacity = 0;
        this.transition.active = false;
    }

    execute()
    {
        if(!this.do_transition || !this.transition) return;

        this.transition.active = true;
        this.transition.opacity = 255;
        
        cc.tween(this.transition)
                .to(this.duration, { opacity: 0 })
                .call( () =>
                      {
                        this.transition.active = false;
                      })
                .start();
        //TouchManager.instance.turnOffInDuration(this.duration+1);
    }
}

@ccclass('PortalVents')
export class PortalVents
{
    @property(
        {
            tooltip: "The signal's ID with which the global_callback will register. Ensure that this is a unique ID; otherwise, the global_callback will register with the already registered callback using that ID."
        }
    )
    signal_id: string = "";

    @property(
        {
            tooltip: "Bind all these event direct to the given signal above, which mean, whenever the above signal is called, these events also be called."
        }
    )
    bind_to_signal: boolean = true;

    @property(
        {
            type: [cc.Component.EventHandler],
            tooltip: "Bind all your events here. \nThese events will be emited with the format: [The Component, Custom Event Data]"
        }
    )
    vents: cc.Component.EventHandler[] = []

    init()
    {
        const cb = global_callback.register(this.signal_id);
        if(this.bind_to_signal) cb.quickReg(this.emit, this, 0, 10);
    }

    invoke()
    {
        if(this.bind_to_signal) return;
        this.emit()
    }
    
    emit()
    {
        for(const ret of this.vents) ret.emit([ret.component, this]);
    }
}

@ccclass('PortLoader')
export class PortLoader
{
    @property({ displayName: "-------" })
    get line() { return game_constant.line }
    @property()
    _id_: string = '';
    @property( { tooltip: "The id name of this `Loader`, should be a unique id to distinguish each other." } )
    get id() { return this._id_ }
    set id(value: string)
    {
        this._id_ = value;
        if(this.trans_events && !this.trans_events.signal_id )
        {
            this.trans_events.signal_id = value;
        }
    }

    @property(
        {
            type: cc.Prefab,
            visible() { return !this.dir },
            tooltip: "The target prefab need to be loaded direct to the main canvas."
        }
    )
    prefab!: cc.Prefab;

    @property(
        {
            visible() { return !this.prefab },
            tooltip: "The direction of the prefab which need to be loaded direct to the main canvas. \nThis prefab should be located in the `resources` folder."
        }
    )
    dir: string = "";

    @property({ tooltip: "Do `Init` state at the `start` life cycle state." })
    init_loader: boolean = true;

    @property({ min: 0, tooltip: "The time dalation before executing the `LOADING` state." })
    delay: number = 0;

    @property({tooltip: "Clean up the `Node` which is instantiated by this `Loader`." })
    do_cleanup: boolean = true;

    @property( { type: TransitionOption, tooltip: "Some option for the `Transition` which will be executed whenever this `Loader` is called to load." } )
    transition: TransitionOption = new TransitionOption();

    @property( { type: PortalVents , tooltip: "Handle all the transition's event. These events will be executed after this `Loader` is loaded successfully."} )
    trans_events: PortalVents = new PortalVents();

    _node_!: cc.Node;
    _loaded_: boolean = false;

    constructor()
    {
        this._id_ = supporter.GenerateUUID();
    }

    static instance(id: string)
    {
        let ret = new PortLoader();
        ret.id = id;
        return ret;
    }

    init()
    {
        if(this._loaded_) return;
        if(this.prefab)
        {
            this._node_ = cc.instantiate(this.prefab);
        }
        else if(!!this.dir)
        {
            game_support.loadPrefab(this.dir, (pf: cc.Prefab) => 
                                    {
                                        this._node_ = cc.instantiate(pf);
                                    }, null)
        }

        this.init_vent();
        this.transition.init();
    }

    load()
    {
        if(!this._node_) this.init();
        const cv = gm.getMainCanvas();
        cv.scheduleOnce(() => 
        {
            if(this.cleanup) SupremePortal.instance().cleanup();
            cv.node.addChild(this._node_);
            this._node_.setPosition(0, 0, 0);

            this.trans_events.invoke();
            this.transition.execute();

            this._loaded_ = true;

            
        }, this.delay)
    }

    init_vent()
    {
        this.trans_events.init();
        global_callback.quickRegAtId(this.trans_events.signal_id, this.load, this)
    }

    cleanup()
    {
        if(this._loaded_) 
        {
            this._node_.removeFromParent();
            this._node_.destroy();
        }
    }
}

@ccclass('PortLoaderManager')
export class PortLoaderManager
{

    @property(
        {
            type: PortLoader,
        }
    )
    loader: PortLoader = new PortLoader();

    @property(
        {
            tooltip: ""
        }
    )
    start_up: boolean = false;

    static create(id: string, start_up: boolean)
    {
        let ret = new PortLoaderManager();
        ret.loader = PortLoader.instance(id);
        ret.start_up = start_up;

        return ret;
    }

    init()
    {
        this.loader.init();
    }

    cleanup()
    {
        this.loader.cleanup();
    }
}

@ccclass('MraidSettup')
export class MraidSettup
{
    @property(
        {
            tooltip: "Enable if this is an encard."
        }
    )
    is_end_card: boolean = false;

    @property(
        {
            type: cc.Enum(TargetPlatform)
        }
    )
    target_platform: TargetPlatform = TargetPlatform.APPLOVIN;

    @property()
    get link() 
    {
        const mr = MraidOpener.getInstance()
        if(mr) return mr.mraid;
        return "THERE IS NO MRAID INSTANCE TO CHANGING THE LINK";
    }
    set link(value: string)
    {
        const mr = MraidOpener.getInstance()
        if(mr) mr.mraid = value;
    }

    init()
    {
        const mr = MraidOpener.getInstance();
        if(!mr) return;

        if(!this.is_end_card) mr.disable();
    }
    
    mraid_controller(active: boolean)
    {
        
        const mr = MraidOpener.getInstance();
        if(active) mr.enable();
        else mr.disable();
    }


}

@ccclass
@menu('Playable/Supreme Portal')
@executeInEditMode()
export class SupremePortal extends ExpertComponent 
{
    private static _instance_: SupremePortal;
    public static instance()
    {
        return SupremePortal._instance_;
    }

    @property({ type: ErrorDetector, visible() { return !this.erroror.all_pass } })
    erroror: ErrorDetector = new ErrorDetector();

    @property(
        {
            type: MraidSettup,
        }
    )
    mraid: MraidSettup = new MraidSettup();

    @property(
        {
            type: [PortLoaderManager]
        }
    )
    portal: PortLoaderManager[] = [
                                    PortLoaderManager.create('start_up', true),
                                    PortLoaderManager.create('win', false),
                                    PortLoaderManager.create('lose', false),
                                  ]


    preException(): void {}

    protected start(): void 
    {
        SupremePortal._instance_ = this;    
        if(CC_EDITOR) return; 

        this.mraid.init();

        switch(this.mraid.target_platform)
        {
            case TargetPlatform.APPLOVIN:
                this.direct_load();
                break;
            case TargetPlatform.UNITY:
                this.unityAdStart();
                break;
            case TargetPlatform.MINTEGRAL:
                this.minter_start();
                break;
        }
    }

    direct_load()
    {
        let pl: PortLoader;
        for(const ret of this.portal)
        {
            if(ret.start_up || ret.loader.init_loader)
            {
                if(ret.start_up) pl = ret.loader;
                ret.init();
            }
        }
        pl.load();
    }

    load(loader: PortLoader | string)
    {
        let pl: PortLoader;

        if(loader instanceof PortLoader) pl = loader;
        else 
        {
            for(const ret of this.portal)
            {
                if(ret.loader._id_ === loader)
                {
                    pl = ret.loader;
                }
            }
        }

        pl.load();
    }

    @property(PortLoaderManager)
    _last_!: PortLoaderManager;

    protected update(dt: number): void 
    {
        if(CC_EDITOR) this.varify_porter_array()
    }

    varify_porter_array()
    {
        if(!this._last_)
        {
            if(this.portal.length > 0) this._last_ = this.portal[0];
        }
        else this._last_.start_up = true;

        for(const ret of this.portal)
        {
            if(ret.start_up && ret != this._last_)
            {
                this._last_.start_up = false;
                this._last_ = ret;
            }
        }
    }

    cleanup()
    {
        for(const ret of this.portal)
        {
            ret.cleanup();
        }
    }

    MRAID_ENABLE() { this.mraid.mraid_controller(true) }
    MRAID_DISABLE() { this.mraid.mraid_controller(false) }

    TouchEnable(){
        TouchManager.instance.disable();
    }

    
    TouchDisable(){
        TouchManager.instance.enable();
    }

    LOAD_API(event: any, id: string)
    {
        global_callback.getCallBack(id).invoke();
    }

    STOP_ALL_MUSIC()
    {
        AudioPlayer.Instance.stopAllAudio();
        AudioPlayer.Instance.stopAllEffect();
    }
    unityAdStart() {
        // @ts-ignore
        if (mraid.getState() === 'loading') mraid.addEventListener('ready', this.onSdkReady.bind(this));
        else this.onSdkReady();
    }


    onSdkReady() {
        // @ts-ignore
        mraid.addEventListener('viewableChange', this.viewableChangeHandler.bind(this));
        // @ts-ignore
        if (mraid.isViewable())
        {
            this.showMyAd();
        }
    }

    showMyAd() 
    {
        this.direct_load();
    }

    viewableChangeHandler(viewable) 
    {
        if (viewable) this.showMyAd();
    }
///////////////////////////////////////////////////////////////////////

minter_start(){
    //@ts-ignore
    window.gameStart = function() {  }
    //@ts-ignore
    window.gameClose = function() {  }

    //@ts-ignore
    window.gameReady && window.gameReady();
    this.direct_load();
}

minter_end(){
    //@ts-ignore
    window.gameEnd && window.gameEnd();
}
}
