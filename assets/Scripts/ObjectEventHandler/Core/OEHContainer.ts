import {BaseMasterClass} from "../../Component/ExpertComponent";
import {ObjectEventHandler} from "./ObjectEventHandler";
import {OEHPreviewContainer} from "./OEHPreview";
import OEHTriggerConditions from "./OEHTriggerConditions";
import {readonly} from "../../Support/Decorators";
import {global_callback} from "../../Callback/GlobalCallback";

const {ccclass, property} = cc._decorator;

@ccclass('OEHContainer')
export default class OEHContainer extends BaseMasterClass
{
    public static create(preview: OEHPreviewContainer)
    {
        let ret = new OEHContainer();
        if(ret && ret.init(preview)) return ret;
        return null;
    }

    _log: string = "[OEHContainer] Log: ";


    protected _owner: cc.Component = null;

    private _author: OEHPreviewContainer = null;

    protected oehList: ObjectEventHandler[] = [];

    private _trigger: OEHTriggerConditions = null;

    private _order: number = 0;

    public get getOrder() {return this._order;}
    protected init(preview: OEHPreviewContainer)
    {
        this._author = preview;
        this._owner = preview.getOwner;
        preview.setUpForContainer(this);
        return true;
    }

    public setList(list: ObjectEventHandler[], trigger: OEHTriggerConditions ,preview: OEHPreviewContainer)
    {
        if(preview && preview === this._author)
        {
            this.oehList = list;
            this._trigger = trigger;
            this._order = this._author.getOrder;
            this._author = null;
        }
    }

    public preException(): void
    {
    }

    public visit(dt: number)
    {
        for(const ret of this.oehList)
        {
            ret.update(dt);
        }
    }

    public onEnter()
    {
        if(this._trigger.runAtLoseSignal)
        {
            global_callback.lose.quickReg( () => {
                for (const ret of this.oehList) ret.execute(null);
            }, this)
        }
        if(this._trigger.runAtWinSignal)
        {
            global_callback.win.quickReg( () => {
                for (const ret of this.oehList) ret.execute(null);
            }, this)
        }
        if(this._trigger.customSignalId.length > 0)
        {
            for(const ret of this._trigger.customSignalId)
            {
                global_callback.register(ret);
            }
            for(const ret of this._trigger.customSignalId)
            {
                global_callback.getCallBack(ret).quickReg( () =>
                {
                    for(const ret of this.oehList) ret.execute(null)
                }, this)
            }
        }
        for(const ret of this.oehList)
        {
            ret.onLoad();
        }
    }

    @readonly
    public onCollider(other, self)
    {

        this._trigger.onCollisionEnter(other, self);
        if(this._trigger.valid())
        {
            for(const ret of this.oehList) ret.execute(other.node);
        }
    }

    public reset()
    {
        this.oehList = [];
    }

    public isEmpty()
    {
        return this.oehList.length <= 0;
    }

    public get getOwner()
    {
        return this._owner;
    }

    public getOEH(uuid: string)
    {
        for(const ret of this.oehList)
        {
            if(ret.correctUUID(uuid)) return ret;
        }
        return null;
    }
}
