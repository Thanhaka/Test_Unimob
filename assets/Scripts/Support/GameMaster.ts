const {ccclass, property, executeInEditMode} = cc._decorator;
import {supporter} from "./Support";
import {ExpertComponent} from "../Component/ExpertComponent";

@ccclass
@executeInEditMode
export default class GameMaster extends ExpertComponent
{
    private _contentSize: cc.Size = new cc.Size(0,0);

    @property(
        {
            type: cc.Canvas,
        }
    )
    private mainCanvas: cc.Canvas = null;

    @property(
        {
            type: cc.Camera
        }
    )
    private mainCam: cc.Camera = null;

    @property(
        {
            tooltip: "Check this if you want the `gm.log()` method log out to the console. So you better using `gm.log()` instead of `console.log()`. Notice that, this will not turn off the `Assert` of the `supporter.Assert`.",
            displayName: "Log Debugger ?"
        }
    )
    private allowLogDebugger: boolean = true;

    @property(
        {
            visible()
            {
                return this.allowLogDebugger;
            }
        }
    )
    private timeline: boolean = true;

    @property(
        {
            type: [String]
        }
    )
    config: string[] = [];

    private static _instance = null;

    //@property(
    //    {
    //        type: AudioPlayer
    //    }
    //)
    //private audio: AudioPlayer = null;

    protected onLoad()
    {
        super.onLoad();
        gm = GameMaster._instance = this;
    }

    //public get getAudio()
    //{
    //    return this.audio;
    //}

    protected start()
    {
        this._contentSize = this.mainCanvas.designResolution;
    }

    public static getInstance()
    {
        return GameMaster._instance;
    }


    public getCamera()
    {
        return this.mainCam;
    }
    protected onDestroy() {
    }

    public getVisibleSize(scaleX: number = 1, scaleY: number = 1)
    {
        return new cc.Size(this._contentSize.width * scaleX, this._contentSize.height * scaleY);
    }

    public getHalfVisibleSize()
    {
        let size = this.mainCanvas.designResolution;
        return new cc.Size(size.width/2, size.height/2);
    }

    public sizeToVec2(size: cc.Size)
    {
        return new cc.Vec2(size.width, size.height);
    }

    public getMainCanvas(): cc.Canvas
    {
        return this.mainCanvas;
    }


    _log: string = "[GameMaster] Log: ";

    preException(): void
    {
        this.assert(this.mainCanvas != null, "The main canvas must not be null.")
    }
    public marked: boolean = false;

    log(...params: any[])
    {
        if(!this.allowLogDebugger) return;
        if(this.timeline) supporter.log(params);
        else console.log(params);
    }

    error(...params: any[])
    {
        if(this.timeline) supporter.error(params)
        else console.error(params)
    }

    warn(...params: any[])
    {
        if(this.timeline) supporter.warn(params)
        else console.warn(params);
    }

}

/**
 * @def A shortcut version of `GameMaster.getInstance()`
 */
export let gm = GameMaster.getInstance();       ///< A shortcut version of GameMaster.getInstanc

