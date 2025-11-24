import {supporter} from "../Support/Support";
import executeInEditMode = cc._decorator.executeInEditMode;

const {ccclass, property} = cc._decorator;

@ccclass('BaseMasterClass')
export abstract class BaseMasterClass
{
    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Abstract variables
     */

    /**
     * @des the Exception to catch the Pre-run(onLoad) error.
     * @note Its is better to place this method at the top of the onLoad() function.
     * @abstract
     */
    abstract preException(): void;

    /**
     * @des The pre-fix string, this help you find the Error way faster.
     * @note Example: `[Expert Component] Log: `
     * @abstract
     */
    abstract _log: string;

    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Addition func
     */

    /**
     * @des Fast logout message with `gm.log`
     *
     * @param params Pass anything here
     *
     * @formula this._log + message
     */
    public quickLog(...params: any[]): void
    {
        if(CC_EDITOR) Editor.log(this._log, params)
        else supporter.log(this._log, params);
    }

    public logString(message: string)
    {
        return this._log + message;
    }

    assert(cond: boolean, message: string)
    {
        if(!cond)
        {
            supporter.error(this._log, message);
        }
    }
}
@ccclass
export abstract class ExpertComponent extends cc.Component implements BaseMasterClass
{

    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Abstract variables
     */

    _log: string;
    abstract preException(): void;

    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Editor's variables
     */

    @property(
        {
            readonly: true,
            visible() {return this.message;},
            displayName: "[MSG]",
            multiline: true
        }
    )
    message: string = "";

    @property(
        {
            readonly: true,
            tooltip: "Enable this dude will prevent you from duplicate this `Component` in a single `Node`.",
            visible() {return this.antiDuplicate;}
        }
    )
    protected antiDuplicate: boolean = false;

    @property(
        {
            readonly: true,
            multiline: true,
            visible() {return this.readme.length > 0;},
        }
    )
    protected readme: string = "";

    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Life Cycle func
     */
    protected onLoad()
    {
        this.preException();
        this.antiDuplicateFunction();
        this.expertSelfInit();
        this.init();
    }

    private expertSelfInit()
    {
        this._log = "[" + this.constructor.name + "] Log: ";
    }

    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Overrideable function
     */

    protected init()
    {

    }

    /** ////////////////////////////////////////////////////////////////////////////////////////
     *  Addition func
     */

    /**
     * @des Rewrite version of `BaseMasterClass` class.
     *
     * @param message The message that you want to add.
     * @param params Pass anything here
     *
     * @formula this._log + message
     */
    public quickLog(message: string, ...params: any[]): void
    {
        if(CC_EDITOR) Editor.log(this.logString(message), params)
        else supporter.log(this.logString(message), params);
    }

    public warn(...msg: any[])
    {
        if(CC_EDITOR) Editor.warn(this._log, ...msg);
        else supporter.warn(this._log, ...msg)
    }

    public logString(message: string)
    {
        return this._log + message;
    }

    /**
     * @des Use `game_support.antiDuplicateFunction(cc.Node, any)` to override this method
     * @protected
     */
    protected antiDuplicateFunction()
    {
        this.assert(!this.antiDuplicate, "This `" + this.constructor.name + "` Component is marked as an AntiDuplicate Component, so please override the `ExpertComponent.antiDuplicateFunction` function.")
    }

    assert(cond: boolean, message: string)
    {
        if(!cond)
        {
            this.message = message;
            if(!CC_EDITOR) supporter.error(message);
            else Editor.error(message)
        }
    }

    protected onDestroy(): void {
        this.unscheduleAllCallbacks();
        cc.Tween.stopAllByTarget(this.node);
        cc.Tween.stopAllByTarget(this);
        this.node.stopAllActions();
    }
}

