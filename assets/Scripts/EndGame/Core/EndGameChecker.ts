import Component = cc.Component;
import {ExpertComponent} from "../../Component/ExpertComponent";
import {EGCollectItems} from "../EGCollectGem";
import EGKillEnemies from "../EGKillEnemy";
import EGKillCharacter from "../EGKillCharacter";
import EGRemoveHarmObject from "../EGRemoveHarmObject";
import EGPullPins from "../EGPullPins";
import {global_callback} from "../../Callback/GlobalCallback";


const {ccclass, property} = cc._decorator;

export enum EndGameType
{
    NONE = 0,
    WIN = 1,
    LOSE = 2
}

export enum PullPinAwaitType
{
    NONE,
    NUMBER,
    CERTAIN
}

@ccclass('EventHandlerHelper')
export class EventHandlerHelper
{
    @property(Component.EventHandler)
    event: Component.EventHandler;

    @property(cc.Integer)
    order: number = 0;
}

@ccclass
export default class EndGameChecker extends ExpertComponent
{

    @property()
    noWin: boolean = false;
    preException(): void
    {
        this.assert( !!this.collector || !!this.enemy || !!this.character || !!this.pullPin,this.logString( "Must have a condition to invoke win or lose game."));
    }

    _log: string = "[End Game Checker] Log: " ;

/** EXTEND CALLBACK
 */
    @property(
        {
            tooltip: "Enable this mean ..."
        }
    )
    enablePreSolve: boolean = false;

    @property(
        {
            min: 0,
            visible()
            {
                return this.enablePreSolve;
            }
        }
    )
    preDelayCallPreSolveSignal:number = 0;

/** EXTEND CALLBACK
*/
    @property(
        {
            type: [EventHandlerHelper],
            tooltip: "Drag all the callback functions which will be called in the onQuesPass Signal"
        }
    )
    questPassCallbacks: EventHandlerHelper[] = [];

    @property(
        {
            min: 0
        }
    )
    preDelayCallQuestPassSignal:number = 0;

    @property(
        {
            type: [EventHandlerHelper],
            tooltip: "Drag all the callback functions which will be called in the onQuesFail Signal"
        }
    )
    questFailCallbacks: EventHandlerHelper[] = [];

    @property(
        {
            min: 0
        }
    )
    preDelayCallQuestFailSignal:number = 0;

    /** PRE-SOLVE CALLBACK
     */
    @property(
        {
            type: [EventHandlerHelper],
            tooltip: "Drag all the callback functions which will be called in the onPreSolve Signal",
            visible()
            {
                return this.enablePreSolve;
            }
        }
    )
    preSolveCallbacks: EventHandlerHelper[] = []

    /**
     * //////////////////////////////////////////////////////////////////////////////////////////////////
     * ALL QUEST
     */


    /** ////////////////
     *  COLLECT GEM
     */
    @property(EGCollectItems)
    collector: EGCollectItems = null;

/** KILL ENEMIES
 */
    @property(EGKillEnemies)
    enemy: EGKillEnemies = null;

/** KILL CHARACTER
 */
    @property(EGKillCharacter)
    character: EGKillCharacter = null;

/** OTHER
 */
    @property(EGRemoveHarmObject)
    harms: EGRemoveHarmObject = null;

    @property(EGPullPins)
    pullPin: EGPullPins = null;

/** GENERIC
 */

    public static getInstance()
    {
        if(!EndGameChecker._instance)
        {
            EndGameChecker._instance = new EndGameChecker();
        }
        return EndGameChecker._instance;
    }

    _fail = false;
    _active = true;
    _delayForLose = false;
    _end: boolean = false;

    private static _instance: EndGameChecker = null;

    protected onLoad()
    {
        super.onLoad()
        end_game = EndGameChecker._instance = this;

        for(const ret of this.questPassCallbacks)
        {
            global_callback.win.quickReg( () =>
            {
                ret.event.emit([]);
            }, ret.event.target, ret.order);
        }
        for(const ret of this.questFailCallbacks)
        {
            global_callback.lose.quickReg( () =>
            {
                ret.event.emit([]);
            }, ret.event.target, ret.order);
        }

        /** PRE-SOLVE INIT
         */
        if(this.enablePreSolve)
        {
            for(const ret of this.preSolveCallbacks)
            {
                global_callback.preSolve.quickReg( () =>
                {
                    ret.event.emit([]);
                }, ret.event.target, ret.order);
            }
        }
    }

    public failDispatch()
    {
        this._fail = true;
    }

    protected start()
    {
    }

    /** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
     */
    public killCharacterDispatch(target: cc.Node, callback: Function = null)
    {
        if(this.character)
            this.character.dispatch(target, callback);
    }

    public pullPinDispatch(node: cc.Node, callback: Function = null)
    {
        if(this.pullPin)
            this.pullPin.dispatch(node, callback);
    }

    public killEnemyDispatch(target: cc.Node, callback: Function = null)
    {
        if(this.enemy)
            this.enemy.dispatch(target, callback);
    }

    public harmDispatch()
    {
        if(this.harms)
            this.harms.dispatch(null, null);
    }
    /**
     *  Invoke this function when the (all) gem(s) are destroyed.
     *  After being called, the update() will invoke Quest Fail Signal ('GlobalSignals.questFailSignal.dispatch()') after 2.0s to end the game.
     */
    public gemDestroyedAwaitDispatch()
    {
        if(this.isHarmFinish())
        {
            this.quickLog("[GemDestroyedAwaitDispatch()] ALL GEMS ARE DESTROYED AND HARM OBJECT REMOVED. INVOKE FAIL SIGNAL")
            this.invokeFail();
            return;
        }
        this._delayForLose = true;
    }

    public collectItemDispatch(target: cc.Node, callback: Function = null)
    {
        if(this.collector)
        {
            this.collector.dispatch(target, callback);
        }
    }

    public destroyItemDispatch()
    {
        if(this.collector)
        {
            this.collector.destroyItemDispatch();
        }

    }

    public isEndGame()
    {
        return !this._active;
    }

    /** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
     */
    protected isCollectorFinish()
    {
        if(!this.collector) return true;
        return this.collector.finish;
    }

    protected isKillAllEnemy()
    {
        if(!this.enemy) return true;
        return this.enemy.finish;
    }

    protected isHarmFinish()
    {
        if(!this.harms) return true;
        return this.harms.finish;
    }

    _isAw8: boolean = false;
    protected isPullPinsFinish()
    {
        if(!this.pullPin) return true;
        if(this.pullPin.finish)
        {
            if(!this._isAw8)
            {
                cc.tween(this.node)
                    .delay(this.pullPin.delay)
                    .call(() =>
                    {
                        this.forceCheckWin()
                    }).start();

                this._isAw8 = true;
            }
            return true;
        }
        return false;
    }

    protected isCollectorFail()
    {
        return this.collector && this.collector.fail;
    }

    protected isCharacterDie()
    {
        return (this.character && this.character.fail)
    }

    protected isFailWithHarm()
    {
        return this._fail && this.isHarmFinish();
    }

    checkWin()
    {
        if(this.isCollectorFail() || this.isCharacterDie() || this.isFailWithHarm())
        {
            return EndGameType.LOSE;
        }

        if(this.isPullPinsFinish() && this.isCollectorFinish()  && this.isHarmFinish() && this.isKillAllEnemy())
        {
            return EndGameType.WIN;
        }

        return EndGameType.NONE;
    }

    protected update(dt: number)
    {
        if(this._active)
        {
            this.harmDispatch();
            let ret = this.checkWin();
            switch (ret)
            {
                case EndGameType.LOSE:
                    this._end = true;
                    this.invokeFail()
                    return;
                case EndGameType.WIN:
                    if(!this.noWin)
                    {
                        this.invokeWin();
                        this._end = true;
                    }
                    return;
            }
        }
    }


    /**
     * Force the game to instantly check win or not, this shit should run 1 time.
     * @protected
     */
    public forceCheckWin()
    {
        this.quickLog("FORCE CHECK WIN");
        if(this._end) return;

        this._end = true;
        let endGame = this.checkWin();
        switch (endGame)
        {
            case EndGameType.WIN:
                this.invokeWin();
                return;
        }
        //v If not win, the game will lose even the endGameType is `NONE`
        this.invokeFail();
    }
    protected deActive()
    {
        //if(this.timer) this.clock.node.removeFromParent(true);
        this._active = false;
        this.quickLog("END CHECK");
    }

    _invoked = false;           ///< This will make sure the other signal can not be dispatch when other signal is dispatched.
    public invokeWin()
    {
        if(!this._invoked)
        {
            this.deActive();
            if(this.enablePreSolve)
            {
                cc.tween(this.node).delay(this.preDelayCallPreSolveSignal).call( () =>
                {
                    global_callback.preSolve.invoke();
                }).start()
                return;
            }

            this.quickLog(" {{{{{{{ INVOKE WIN SIGNAL");

            cc.tween(this.node).delay(this.preDelayCallQuestPassSignal).call( () =>
            {
                global_callback.lose.inactive();      ///< This will make sure the Fail Signal dispatch and cause some bugs
                global_callback.win.invoke();       ///< Dispatch the Win Signal
            }).start()
            this._invoked = true;
        }
    }

    public invokeFail()
    {
        if(!this._invoked)
        {
            this.deActive();
            if(this.enablePreSolve)
            {
                this.deActive();
                global_callback.preSolve.invoke();
                return;
            }

            this.quickLog(" {{{{{{{ INVOKE FAIL SIGNAL");
            cc.tween(this.node).delay(this.preDelayCallQuestFailSignal).call( () =>
            {
                //GlobalSignals.questPassSignal.removeAll();
                //GlobalSignals.questFailSignal.dispatch();
                global_callback.win.inactive();
                global_callback.lose.invoke();
            }).start()

            this._invoked = true;
        }
    }
}

export let end_game = EndGameChecker.getInstance();