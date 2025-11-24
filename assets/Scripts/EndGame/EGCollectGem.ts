import {EGCBase} from "./EGCBase";
import {BaseMasterClass} from "../Component/ExpertComponent";
import {supporter} from "../Support/Support";
import {gm} from "../Support/GameMaster";
import {game_support} from "../Support/GameSupport";
import FCBallSpawner from "./FCBallSpawner";

const {ccclass, property, menu} = cc._decorator;


/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */
export abstract class CIBase extends BaseMasterClass
{
    abstract dispatch(caster: cc.Node): boolean;
    abstract destroy(caster: cc.Node): void;
    abstract getItemNum(): number;
    abstract preCondition(): boolean;
    finish: boolean = false;
    fail: boolean = false;
    _log: string;

    constructor() {
        super();
        this._log = "[" +  this.constructor.name + "] Log: ";
    }
}
/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */

@ccclass('CIAmountItem')
export class CIAmountItem extends CIBase
{
    @property(
        {
            type: cc.Integer,
            min: 0
        }
    )
    amount: number = 0;

    private _destroyNum: 0;

    destroy(caster: cc.Node): void
    {
        this._destroyNum ++;
    }

    dispatch(caster: cc.Node): boolean
    {
        this.amount++;
        return !!cc.Node;
    }

    getItemNum(): number
    {
        return this.amount;
    }

    getDestroyedNum(): number
    {
        return this._destroyNum;
    }

    preCondition(): boolean
    {
        return true;
    }

    preException(): void
    {
    }



}

/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */
@ccclass('CINodeItem')
export class CINodeItem extends CIBase
{
    preCondition(): boolean
    {
        return this.targetCollectItems.length > 0;
    }

    preException()
    {
        this.assert(this.preCondition(), this.logString("The TargetCollectItems must not be empty."))
    }

    @property(
        {
            type: [cc.Node],
            tooltip: "Drag all you nodes that need to be collected here."
        }
    )
    targetCollectItems: cc.Node[] = [];

    @property(
        {
            tooltip: "",
            visible()
            {
                return this.targetCollectItems.length > 0;
            }
        }
    )
    flushArrayAfterCollecting: boolean = true;

    dispatch(caster: cc.Node)
    {
        for(let i = 0; i < this.targetCollectItems.length; i++)
        {
            if(this.targetCollectItems[i] === caster)
            {
                if(this.flushArrayAfterCollecting)
                {
                    this.targetCollectItems.splice(i, 1);
                }
                return true;
            }
        }
        return false;
    }

    getItemNum(): number
    {
        return this.targetCollectItems.length;
    }

    logOutTarget()
    {
        for(const ret of this.targetCollectItems)
        {
            this.quickLog("Target node must be collected: ", ret);
        }
    }

    destroy(caster: cc.Node): void
    {
        for(let i = 0; i < this.targetCollectItems.length; i++)
        {
            if(this.targetCollectItems[i] === caster)
            {
                this.fail = true;
                return;
            }
        }
    }
}

/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */
@ccclass('CISpawnerItem')
export class CISpawnerItem extends CIBase
{

    preCondition(): boolean
    {
        return this.itemSpawner.length > 0;
    }

    preException(): void
    {
        this.assert(this.preCondition(), this.logString("The ItemSpawner must not be empty."))
    }

    @property({
        type: [FCBallSpawner],
        tooltip: "Drag all the spawners that spawn item.",

    })
    itemSpawner: FCBallSpawner[] = [];

    dispatch(caster: cc.Node): boolean
    {
        return true;
    }

    getItemNum(): number
    {
        let num: number = 0;
        for(const ret of this.itemSpawner)
        {
            num += ret.getBallNum();
        }
        return num;
    }

    _destroyedNum: number = 0;

    destroy(caster: cc.Node): void
    {
        this._destroyedNum++;
    }
}

/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */

export enum CollectGemQuestType
{
    ONE,
    MULTI,
}

/** //////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
 */
@ccclass
@menu('EndGame/CollectItems')
export class EGCollectItems extends EGCBase
{
    preException(): void
    {
        if(this.collectItemType === CollectGemQuestType.MULTI) {
            if (supporter.Assert(!!this.nodeItemCollector || !!this.itemSpawner || !!this.amountCollect , this.logString("Must have a quest to do. Both `NodeItemCollector` and `ItemSpawner` are null")))
            {
                if((this.nodeItemCollector && !this.nodeItemCollector.preCondition()) || (this.itemSpawner && !this.itemSpawner.preCondition()))
                {
                    gm.warn(this.logString("Caught an exception /v"));
                    this.nodeItemCollector.preException();
                    this.itemSpawner.preException();
                }
            }
        }
    }
    _log: string = "[EGCollectItems] Log: ";

    /** COLLECT GEMS
     */

    @property(cc.AudioClip)
    audio: cc.AudioClip = null;
    @property({min: 0, visible() {return !!this.audio}})
    vol: number = 0.5

    @property(
        {
            type: cc.Enum(CollectGemQuestType),
            tooltip: "Please select your 'Collect Gems' quest type. Depending on the quest type you choose, you will need to drag something onto it.",
            displayName: "Collect Item Quest Type"
        }
    )
    collectItemType: CollectGemQuestType = CollectGemQuestType.ONE;

    @property(
        {
            type: CIAmountItem,
            tooltip: "",
            visible()
            {
                return this.collectItemType === CollectGemQuestType.MULTI;
            }
        }
    )
    amountCollect: CIAmountItem = null;

    @property(
        {
            type: CINodeItem,
            tooltip: "",
            visible()
            {
                return this.collectItemType === CollectGemQuestType.MULTI;
            }
        }
    )
    nodeItemCollector: CINodeItem = null;

    @property({
        type: CISpawnerItem,
        tooltip: "",
        visible()
        {
            return this.collectItemType === CollectGemQuestType.MULTI;
        }
    })
    itemSpawner: CISpawnerItem = null;

    @property({
        type: cc.Integer,
        min: 0,
        max: 100,
        tooltip: "The percentage of the amount that we need to collect in order to pass the quest.",
        visible()
        {
            return this.collectItemType === CollectGemQuestType.MULTI;
        }
    })
    amount: number = 100;

    @property(
        {
            type: cc.Label,
            tooltip: "Drag the Label Node contain the Label Component here to display the specific percentage of collected coins.",
        }
    )
    label: cc.Label = null;

    @property(
        {

        }
    )
    hideLabel: boolean = false;

    @property(
        {

        }
    )
    showAtEnd: boolean = false;

    @property(
        {
            visible() { return this.label; }
        }
    )
    suffix: string = "%";

    @property(
        {
            type: cc.Sprite,
            tooltip: "Drag the Sprite Node contain the Sprite Component here to display after player finish the collecting item mission.",
            visible()
            {
                return this.label;
            }
        }
    )
    doneSprite: cc.Sprite = null;

    _collectedItem: number = 0;
    _targetAmountItem: number = 1;
    _totalItem: number = 1;
    _destroyedItem: number = 0;
    _destroyale: number = 0;

    /** ALL FUNCTION
     */
    getCollectedItemPercent(over_load: boolean = false)
    {
        return supporter.PerfectPercent(this._collectedItem, this._targetAmountItem, over_load);
    }

    get percentage()
    {
        return this._collectedItem/this._targetAmountItem;
    }

    /** Invoke this every time one item is collected
     */
    public dispatch(target: cc.Node = null, callback: Function = null)
    {
        switch (this.collectItemType)
        {
            case CollectGemQuestType.MULTI:
                if(this.nodeItemCollector && this.nodeItemCollector.dispatch(target)) this._collectItemDispatch(callback);
                if(this.itemSpawner && this.itemSpawner.dispatch(target)) this._collectItemDispatch(callback);
                if(this.amountCollect && this.amountCollect.dispatch(target)) this._collectItemDispatch(callback);
                break;

            case CollectGemQuestType.ONE:
                this._collectItemDispatch(callback);
                break;
        }

        this.finish = this.isFinish();
        this.quickLog("Is Finish collect gem?: " + this.finish);
    }

    protected _collectItemDispatch(callback: Function)
    {
        this._collectedItem++;
        if(callback) callback();
        if(this.audio)
        {
            cc.audioEngine.play(this.audio, false, this.vol);
        }
        this.quickLog("COLLECT: " + this._collectedItem + "/" + this._targetAmountItem)
        if(this.label)
        {
            this.label.node.active = !this.showAtEnd;
            this.label.string = this.getCollectedItemPercent().toString() + this.suffix;
        }
    }

    /** Check if the item is finished collect
     */
    public isFinish()
    {
        if(this._collectedItem >= this._targetAmountItem)
        {
            this.quickLog("FINISH COLLECT ITEM");
            if(this.label && this.doneSprite)
            {
                this.label.node.active = this.showAtEnd;
                this.doneSprite.node.active = true;
                cc.tween(this.doneSprite.node).to(1.5, {opacity: 255}).start()
            }
            return true;
        }
        return false;
    }

    public isFail()
    {
        if(this.collectItemType === CollectGemQuestType.ONE)
        {
            if(this._destroyedItem >= this._destroyale)
            {
                this.quickLog("Destroyed one item");
                return true;
            }
            return false;
            //return game_support.returnBooleanWithMessage(this._destroyedItem >= this._targetAmountItem, this.logString("DESTROYED ONE ITEM"));
        }

        if(this._destroyedItem >= this._destroyale)
        {
            this.quickLog("Destroyed multi item");
            return true;
        }
        return false;
    }

    public destroyItemDispatch()
    {
        this._destroyedItem++;
        this.fail = this.isFail();

        this.quickLog("DESTROY: " + this._destroyedItem)
    }

    onLoad()
    {
        super.onLoad();
    }

    protected start()
    {
        this._totalItem = 1;
        if(this.label)
        {
            this.label.string = "0" + this.suffix;
            this.label.node.active = !this.hideLabel;
        }
        if(this.doneSprite)
        {
            this.doneSprite.node.active = false;
        }

        switch (this.collectItemType)
        {
            case CollectGemQuestType.ONE:
                this.nodeItemCollector = null;
                this.itemSpawner = null;
                break;
            case CollectGemQuestType.MULTI:
                this._totalItem = 0;
                if(this.itemSpawner)
                {
                    this._totalItem += this.itemSpawner.getItemNum();
                }

                if(this.nodeItemCollector)
                {
                    this._totalItem += this.nodeItemCollector.getItemNum();
                    this.nodeItemCollector.logOutTarget();
                }

                if(this.amountCollect)
                {
                    this._totalItem += this.amountCollect.getItemNum();
                }
                this._targetAmountItem = this.amount / 100 * this._totalItem;
                this._destroyale = this._totalItem - this._targetAmountItem;
                break;
        }
        this.quickLog("Target amount: " + this._targetAmountItem);
        this.quickLog("Destroyale amount: " + this._destroyale);
    }
}
