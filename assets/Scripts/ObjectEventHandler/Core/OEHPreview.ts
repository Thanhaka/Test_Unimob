import {ObjectEventHandler} from "./ObjectEventHandler";
import OEHComponent from "./OEHComponent";
import {BaseMasterClass} from "../../Component/ExpertComponent";
import OEHContainer from "./OEHContainer";
import {OEHFactory} from "./OEHFactory";
import {game_support} from "../../Support/GameSupport";
import OEHTriggerConditions from "./OEHTriggerConditions";
import Port from "../../Playable/Port";

const {ccclass, property} = cc._decorator;

@ccclass('OEHComponentHelper')
export class OEHComponentHelper
{
    @property( {readonly: true, tooltip: "The name of the ObjectEventHandler."} )
    id: string;

    @property( {tooltip: "Check me to mark this OEH to be added to the Preview"} )
    add_me: boolean = false;

    constructor(id: string)
    {
        this.id = id;
    }
}

@ccclass('OEHPreview')
export class OEHPreview
{
    visible: boolean = true;

    @property( {type: ObjectEventHandler, visible() {return this.visible;}} )
    oeh: ObjectEventHandler = null;

    @property( {visible() {return this.visible;}} )
    remove: boolean = false;

    @property( { visible() {return this.visible && this.remove} })
    remove_confirm: boolean = false;

    public static create(oeh: ObjectEventHandler, owner: cc.Component)
    {
        let ret = new OEHPreview();
        if(oeh)
        {
            oeh.setParent(owner);
            ret.oeh = oeh;
            ret.remove = false;
            ret.remove_confirm = false;
            return ret;
        }
        return null;
    }
}

/**
 * THIS OBJECT IS ONLY RUN AT EDITOR MODE
 */
@ccclass('OEHPreviewContainer')
export class OEHPreviewContainer extends BaseMasterClass
{
    public static create(owner: OEHComponent)
    {
        let ret = new OEHPreviewContainer();
        if(ret && ret.init(owner))
        {
            return ret;
        }
        return null;
    }
    @property({readonly: true, visible(){return this.short_cut}})
    line: string = "+--------------------------------------------+"
    @property({type: String, multiline: true, tooltip: "The name of the preview container."})
    name: string = "This is the name of this preview container.";

    @property( {displayName: "Short-cut", tooltip: "Make this preview-container look shorter"} )
    protected short_cut: boolean = false;

    @property( {visible() {return this.short_cut;}, multiline: true, displayName: "How I Work", readonly: true, tooltip: "The automatic text to describe about how this Preview-Container work at Preview mode."} )
    protected sc_msg: string = ""

    @property( {displayName: "See more:", visible() {return!this.short_cut;}} )
    protected viewFullDetails: boolean = false;

    @property( {type: cc.Integer, visible() {return !this.short_cut;}, tooltip: "Like `zIndex`, this determine the priority of the container, this sort all the Preview-Container inside its OEHComponent to define which one should execute first."} )
    protected cOrder: number = 0;

    @property( {readonly:true, visible() {if(this.short_cut) return false; return this.viewFullDetails;}, tooltip: "The Log string of this preview container."} )
    _log: string = "[OEHContainer] Log: ";

    @property( {readonly:true, type: cc.Component, visible() {/**if(this.short_cut)**/ return false; /**return this.viewFullDetails;**/}} )
    protected _owner: cc.Component = null;

    @property( {displayName: "Editor Mode", tooltip: "The editor mode help you to add, remove or reset the preview.\n If you do not see anything happen after checking this box, this mean the [List] is empty.", visible() {return !this.short_cut}})
    private editor: boolean = false;

    @property( {type: OEHTriggerConditions, visible() {return !this.short_cut;}, tooltip: "Define the condition to trigger these OEH inside this Preview-Container."} )
    private triggers: OEHTriggerConditions = null;

    @property( {type: [OEHComponentHelper], visible() {if(this.short_cut) return false; return this.editor;}} )
    private contentList: OEHComponentHelper[] = []


    @property(
        {
            visible()
            {
                if(!this.editor) return false;
                if(this.contentList.length <= 0 ) return false;
                for(const ret of this.contentList)
                {
                    if(ret.add_me) return true;
                }
            }
        }
    )
    private add_confirm: boolean = false;

    @property( {readonly:true, type: [OEHPreview], displayName: "[List]", visible(){return !this.short_cut}} )
    protected oehList: OEHPreview[] = [];

    @property({ visible() {return !this.isEmpty() && this.editor;}})
    private reset: boolean = false;

    @property({visible() {return this.reset && this.editor;}})
    private reset_confirm: boolean = false;

    @property( {} )
    private remove: boolean = false;

    public get removingMarked() { return this.remove; }
    public markedAsRemove(bool: boolean) { this.remove = bool; }

    public get getOrder() { return this.cOrder; }
    public isValid() {return !!this._owner; }

    public setUpForContainer(container: OEHContainer)
    {
        let temp: ObjectEventHandler[] = [];
        for(const ret of this.oehList)
        {
            temp.push(ret.oeh);
        }
        container.setList(temp, this.triggers, this);
    }

    protected init(owner: OEHComponent)
    {
        this._owner = owner;
        this.triggers = new OEHTriggerConditions();
        return !!this._owner;
    }

    private initContentList()
    {
        let ret = OEHFactory.getInstance().getCreators;
        if(this.contentList.length < ret.size || this.contentList.length > ret.size)
        {
            this.contentList = [];
            ret.forEach((value, key) =>
            {
                this.contentList.push(new OEHComponentHelper(key));
            })
        }
    }

    public preException(): void
    {
    }

    public visit(dt: number)
    {
        this.removingAbstract();
        this.initContentList();
        this.resetAction();
        this.removeAction();
        this.EditorVisit(dt);
        this.addNewObject();
        this.sort();
        if(this.short_cut) this.updateHIW();
    }

    private removeAction()
    {
        for(let i = 0; i < this.oehList.length; i++)
        {
            if(this.oehList[i].remove && this.oehList[i].remove_confirm)
            {
                this.oehList.splice(i, 1)
            }
        }
    }
    private updateHIW()
    {
    }
    private EditorVisit(dt)
    {
        for(const ret of this.oehList)
        {
            ret.oeh.EUpdate(dt);
        }
    }
    public doReset()
    {
        this.oehList = [];
    }

    public addNewObject()
    {
        if(this.add_confirm)
        {
            this.add_confirm = false;
            for(const ret of this.contentList)
            {
                if(ret.add_me)
                {
                    ret.add_me = false;
                    this.editor = false;
                    this._add_object_API(ret.id);
                }
            }
            this.refreshEditor();
        }
    }

    public _add_object_API(id: string)
    {
        let temp = OEHFactory.getInstance().create(id);
        this.oehList.push(OEHPreview.create(temp, this._owner));
        return temp;
    }

    private refreshEditor()
    {
        game_support.refreshAsset('db://assets/scripts/ObjectEventHandler');
    }


    public isEmpty()
    {
        return this.oehList.length <= 0;
    }

    public get getOwner()
    {
        return this._owner;
    }
    protected removingAbstract()
    {
        for (let i = this.oehList.length - 1; i >= 0; i--)
        {
            if(!this.oehList[i].oeh)
            {
                this.oehList.splice(i, 1);
            }
        }
    }

    private resetAction()
    {
        if(!this.editor)
        {
            this.reset = false;
            this.reset_confirm = false;
            return;
        }
        if(this.reset && this.reset_confirm)
        {
            this.reset = false;
            this.reset_confirm = false;
            this.doReset();
        }
    }

    private sort()
    {
        this.oehList.sort( (l, r) => {return r.oeh.getOrder() - l.oeh.getOrder()}) //< Resort
    }
}
