import {ExpertComponent} from "../Component/ExpertComponent";
import {game_support} from "../Support/GameSupport";
import {global_callback} from "../Callback/GlobalCallback";
import MraidOpener from "./MraidOpener";
import TouchManager from "../Touch/TouchManager";
import executeInEditMode = cc._decorator.executeInEditMode;
import AudioPlayer from "../Audio/AudioPlayer";
import { ExpertEventHandler } from "../Component/ExpertEventHandler";
import SmartAudio from "../Audio/SmartAudio";

const {ccclass, property, menu} = cc._decorator;

enum TargetPlatform
{
    NORMAL,
    UNITY,
    IRON_SOURCE
}

@ccclass
@executeInEditMode()
@menu('Playable/Port')
export default class Port extends ExpertComponent
{
    preException(): void
    {
        this.assert(!!this.mraid,"We need MraidOpener to trap user!!");
    }

    @property(
        {
            type: MraidOpener
        }
    )
    mraid: MraidOpener = null;

    @property(
        {
            min: 0,
        }
    )
    delayNext: number = 0;

    @property(
        {
            min: 0,
        }
    )
    delayReload: number = 0;

    @property(
        {
            type: cc.Prefab,
            tooltip: "Drag your `Prefab` here",
            visible() {return !this.targetDir}
        }
    )
    target: cc.Prefab = null;

    @property(
        {
            tooltip: "In put your `Prefab's direction` here.",
            visible() {return !this.target}
        }
    )
    targetDir: string = "";

    @property( 
        {
            visible() {return !!this._targetLoad;},
            readonly: true
        }
    )
    _targetLoad: string = null;

    @property(
        {
            type: cc.Prefab
        }
    )
    end: cc.Prefab = null;

    @property(
        {
            type: cc.Prefab
        }
    )
    reloadX: cc.Prefab = null;

    @property(cc.Node)
    flash: cc.Node = null;

    @property(
        {
            readonly: true
        }
    )
    loadedSuccess: boolean = false;

    @property(
        {
            type: cc.Enum(TargetPlatform)
        }
    )
    target_platform: TargetPlatform = TargetPlatform.NORMAL;

    @property( 
        {

        }
    )
    override_win_signal: boolean = false;

    @property(
        {
            type: [ExpertEventHandler],
            visible() { return this.override_win_signal; }
        }
    )
    win_signals: ExpertEventHandler[] = []

    @property( 
        {

        }
    )
    override_fail_signal: boolean = false;

    @property(
        {
            type: [ExpertEventHandler],
            visible() { return this.override_fail_signal; }
        }
    )
    fail_signals: ExpertEventHandler[] = []

    @property()
    no_off_mraid: boolean = false;

/**
 * # Global API
 */



/**
 * # INSTANCE 
 */
    public static instance: Port = null;
/**
 * 
 */

    _targetLevel: cc.Node = null;
    _nextLevel: cc.Node = null;
    
    _reloadLv: cc.Node = null;


    load(prefab: cc.Prefab)
    {
        this._targetLevel = cc.instantiate(prefab);
        this._nextLevel = cc.instantiate(this.end);
        this._reloadLv = cc.instantiate(this.reloadX);

        if(!CC_EDITOR)
        {
            this.target = prefab;
            game_support.setNewParent(this._targetLevel, this.node);
            if(!this.no_off_mraid) this.mraid.disable();
            this.quickLog("ON LOAD", this._targetLevel, global_callback.win)
            //gm.audio.playAudio(AudioId.NONE, true, 1)
        }
        //this.node.addChild(this._targetLevel)


        if(!this.override_win_signal) global_callback.win.quickReg(this.next, this, 0, -1);
        else 
        {
            global_callback.win.quickReg(
                () =>
                {
                    for(const ret of this.win_signals)
                    {
                        ret.execute();
                    }
                }
            )
        }

        if(!this.override_fail_signal) global_callback.lose.quickReg(this.reload, this, 0, -1);
        else 
        {
            global_callback.lose.quickReg(
                () =>
                {
                    for(const ret of this.fail_signals)
                    {
                        ret.execute();
                    }
                }
            )
        }
    }

    protected onLoad()
    {
        super.onLoad()

        Port.instance = this;

        this.loadedSuccess = false;
        this.flash.active = false
        this._fixed_target_dir();

        switch (this.target_platform)
        {
            case TargetPlatform.NORMAL:
                this.loadGame();
                break;
            case TargetPlatform.UNITY:
                if(!CC_EDITOR) this.unityAdStart();
                break;
            case TargetPlatform.IRON_SOURCE:
                if(!CC_EDITOR)
                {
                    //@ts-ignore
                    dapi.isReady();
                    this.loadGame();
                }
                break;
        }
    }

    /******************************************************************************************************
     */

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
    showMyAd() {
        this.loadGame();
    }
    viewableChangeHandler(viewable) {
        if (viewable) {
            this.showMyAd();
        }
        else
        {
        }
    }

    /******************************************************************************************************
     */

    loadGame()
    {
        game_support.loadPrefab(this._targetLoad,
            (pf: cc.Prefab) =>
            {
                this.load(pf)
            }, null);
    }

    next()
    {
        TouchManager.instance.turnOffInDuration(this.delayNext);
        global_callback.lose.inactive();
        //gm.getAudio.stopAllEffect();
        cc.tween(this.node).delay(this.delayNext).call( () =>
        {
            //this.stopMusic();
            this._targetLevel.stopAllActions();
            this._targetLevel.removeFromParent(true);
            game_support.setNewParent(this._nextLevel, this.node);
            this.doFlash();
            this.activeMraid();
        }).start();
    }

    reload()
    {
        global_callback.win.inactive();
        TouchManager.instance.turnOffInDuration(this.delayReload);
        //gm.getAudio.stopAllEffect();
        cc.tween(this.node).delay(this.delayReload).call( () =>
        {
            //this.stopMusic();
            game_support.setNewParent(this._reloadLv, this.node);
            this._reloadLv.zIndex = 10;
            this._targetLevel.stopAllActions();
            this._targetLevel.removeFromParent(true);
            this.doFlash();
            this.activeMraid();
        }).start();
    }

    stopMusic()
    {
        AudioPlayer.Instance.stopAllAudio();
        AudioPlayer.Instance.stopAllEffect();

        //SmartAudio.getInstance().stop_all();
    }

    activeMraid()
    {
        this.mraid.enable();
    }

    inactiveMraid() 
    {
        this.mraid.disable()
    }

    doFlash()
    {
        this.flash.active = true;
        this.flash.opacity = 255;
        cc.tween(this.flash)
            .to(0.75, {opacity: 0})
            .call( () =>
            {
                this.flash.active = false
            })
            .start()
    }

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this._fixed_target_dir();
            this.loadedSuccess = !!this._targetLevel;
        }
    }

    private _fixed_target_dir()
    {
        if(this.target)
        {
            this._targetLoad = "prefabs/" + this.target.name;
            if(!this._targetLoad) this.target = null;
        } 
        else this._targetLoad = this.targetDir;
    }

    load_api(prefab: cc.Prefab, delay: number, enable_mraid: boolean = true)
    {
        TouchManager.instance.turnOffInDuration(this.delayNext);
        const u = cc.instantiate(prefab)

        cc.tween(this.node).delay(delay).call( () =>
        {
            game_support.setNewParent(u, this.node);
            u.zIndex = 10;
            this._reloadLv.stopAllActions();
            this._reloadLv.removeFromParent(true);
            this._targetLevel.stopAllActions();
            this._targetLevel.removeFromParent(true);
            if(enable_mraid) this.activeMraid();
        }).start();
    }


}
