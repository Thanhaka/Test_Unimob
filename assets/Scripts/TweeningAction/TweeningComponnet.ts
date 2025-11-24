import { ExpertComponent } from "../Component/ExpertComponent";
import {game_constant} from "../Config/GameConstant";
import { game_support } from "../Support/GameSupport";
import { _TAC_F_ } from "./Core/Conditions/Abstract/TAContidions";
import TACManager from "./Core/Conditions/Manager/TACManager";
import { TAEditorMode } from "./Core/Editor/TAEditorMode";
import { EXTObject } from "./Core/Mechanic/Abstract/EXTObject";

const {ccclass, property, executeInEditMode, help, menu, playOnFocus} = cc._decorator;

@ccclass('ArrayEXTObject')
export class ArrayEXTObject
{
    @property({visible() {return true;}, type: [EXTObject], readonly: true})
    action: EXTObject[] = [];

    setArray(value: EXTObject[])
    {
        this.action = value;
    }
}


@ccclass('BackendAction')
export class BackendAction
{
    @property({visible() {return true;}, type: TACManager, readonly: true})
    condition: TACManager = new TACManager();
    
    querring: boolean = false;
    action: cc.Tween = null;

    _stacking_num_: number = 0;
    _is_acting_: boolean = false;

    invoked_num: number = 0;
    _name_: string = '';

    blocking: boolean = false;
    constructor(action, condition: TACManager, is_querring: boolean = false)
    {
        this.condition = condition;
        this.querring = is_querring;
        this.action = action;
        if(this.querring) this.action.call( () => { this._is_acting_ = false; this.querring_invoke() } )

    }

    log()
    {
        console.log("[BackendAction] Log: ", this.condition, this.action)
    }

    init()
    {
        this._name_ = game_support.getTargetFromTween(this.action).getComponent(TweeningComponent).extender.details;
        this.condition.init();
        this.auto_invoke();
    }

    update(dt)
    {
        this.condition.update(dt)
        this.auto_invoke();
    }

    auto_invoke()
    {
        if (this.blocking) return;
        if(this.querring)
        {
            if(this.condition.is_passing())
            {
                if(!this._is_acting_) this.invoke_API();
                else this._stacking_num_ ++;
            }
        }
        else if(this.condition.is_passing()) this.invoke_API()
    }

    querring_invoke()
    {
        if(this._stacking_num_ > 0 && !this._is_acting_)
        {
            this._stacking_num_--;
            this.invoke_API();
        }
    }

    stop()
    {
        if(this.querring) this._stacking_num_ = 0;
        this.action.stop();
    }

    block_condition( blocking: boolean){
        this.blocking = blocking;
    }

    enter_collision(other: cc.Collider, self: cc.Collider)
    {
        this.condition.enter_collision(other, self);
    }

    invoke_API()
    {
        if(this.blocking) return;
        this._is_acting_ = true;
        this.invoked_num++;
        this.action.start();
    }
}

@ccclass('TCExtender')
export class TCExtender
{
    @property(
        {
        }
    )
    details: string = "A NEW TWEENING COMPONENT.";

    @property(
        {
            type: cc.Node
        }
    )
    main: cc.Node = null;

    @property(
        {
            tooltip: ""
        }
    )
    querring: boolean = false;

    @property()
    notify: boolean = true;

    static create(main: cc.Node)
    {
        let ret = new TCExtender();
        ret.main = main;
        return ret;
    }
}

@ccclass
@executeInEditMode
@help("https://tsernxgamee.github.io/Readme/")
@menu('Expert Component/TweeningComponents')
@playOnFocus
export default class TweeningComponent extends ExpertComponent 
{

    @property(
        {
            type: TCExtender,
        }
    )
    extender: TCExtender = null;       

    @property( 
        {
            type: TAEditorMode
        }
    )
    previewer: TAEditorMode = new TAEditorMode();

    @property({visible() {return false}, type: [EXTObject], readonly: true})
    action: EXTObject[] = [];

    _action: any;

    @property( {visible() {return false;}, type: [BackendAction], readonly: true} )
    be_action: BackendAction = null;

    protected init(): void 
    {
        if(CC_EDITOR)
        {
            this._extend_action();
            if(!this.extender)
            {
                this._action = cc.tween(this.node);
            }
            return;
        }

            this._action = cc.tween(this.extender.main);

            for(const ret of this.action)
            {
                this._action = ret.gen(this._action)
            }



            this.be_action = new BackendAction(this._action, this.previewer.convert_conditions_to_manager(), this.extender.querring) ;
            this.be_action.init();
    }

    preException(): void
    {

    }

    protected update(dt: number): void 
    {
        if(CC_EDITOR) this._e_updater(dt);
        else this._updater(dt);
    }
    
    protected _e_updater(dt: number): void 
    {
        this.previewer.updater(dt);
        this.init_action();
    }

    protected _updater(dt: number): void 
    {
        this.be_action.update(dt);
    }

    init_action()
    {
        this.action = this.previewer.convert_list_to_action();
    }

    onCollisionEnter(other, self)
    {
        this.be_action.enter_collision(other, self)
    }

    stop()
    {

        this.be_action.stop();    
    }

    block(stop: boolean)
    {
        if(stop) this.stop();
        this.enabled = false;
    }

    block_condition(blocking: boolean){
        this.be_action.block_condition(blocking);
        this.enabled = false;
    }

    execute_API()
    {
        this.be_action.invoke_API();
    }

    add_ext_preview_API(id: string)
    {
        return this.previewer.add_ext_by_id(id);
    }

    add_tac_preview_API(id: string)
    {
        return this.previewer.add_tac_by_id(id);
    }

    _extend_action()
    {
        if(!this.extender) this.extender = TCExtender.create(this.node);
        else
        {
            if(this.extender.notify && this.extender.main != this.node)
            {
                
            }
        }
    }

    clone()
    {
        let ret = new TweeningComponent();
        ret.extender = this.extender;
        ret.previewer = this.previewer;
        ret.action = this.action;
        ret.be_action = this.be_action;
        ret._action = this._action;
        return ret;
    }
}

@ccclass('TweeningComponentSelectionHelper')
export class TweeningComponentSelectionHelper
{
    _tws_: TweeningComponent[] = [];
    @property(TweeningComponent)
    _tc_!: TweeningComponent;
    @property(
        {
            type: TweeningComponent,
            displayName: "Tween Component"
        }
    )
    set tc(tw: TweeningComponent) 
    {
        if(this._tc_ === tw) return;
        this._tc_ = tw;
        this.do_reset();
    }
    get tc() 
    {
        if(this._tc_)
        {
            const node = this._tc_;
            this._tws_ = node.getComponents(TweeningComponent)
            if(this._tws_.length > 1)
            {
                this._list_ = []
                for(const ret of this._tws_)
                {
                    this._list_.push(ret.extender.details);
                }
                return this._tc_;
            }
            else 
            {
                this.tw_selected = this._tws_;
            }
            this._list_ = []
            return this._tc_;
        }
        this._list_ = []

        return this._tc_;
    }

    @property([String])
    _list_: string[] = []
    @property({ type: [String], visible() { return this._list_.length > 0 }, readonly: true })
    get tween_component_list() { return this._list_ }

    @property({ visible() { return this._list_.length > 0 }, displayName: "------" })
    get line1() { return game_constant.line }
    @property({ visible() { return this._list_.length > 0 } })
    selecting_target: string = "";

    @property(
        {
            visible()
            {
                for(const ret of this._list_)
                {
                    if (ret === this.selecting_target)
                    {
                        for(const temp of this.selected_targets)
                        {
                            if (ret === temp) return false;
                        }
                        return true;
                    }

                }
                return false;
            }
        }
    )
    set add(v)
    {
        if(v)
        {
            this.push_value(this.selecting_target);
            this.selecting_target = "";
        }
    }
    get add() { return false }

    push_value(v: string)
    {
        for(const ret of this._tws_)
        {
            if(v === ret.extender.details)
            {
                this.tw_selected.push(ret);
                this.selected_targets.push(v);
            }
        }
    }

    @property({ visible() { return this._list_.length > 0 }, displayName: "------" })
    get line2() { return game_constant.line }

    @property({type: [String], visible() { return this.selected_targets.length > 0}})
    selected_targets: string[] = [];

    @property({type: [TweeningComponent], visible() { return false; }})
    tw_selected: TweeningComponent[] = []

    @property({visible() { return this._list_.length > 0 }})
    get reset() { return false; }
    set reset(v) { if(v) this.do_reset(); }

    do_reset()
    {
        this.selected_targets = []
        this.tw_selected = []
    }

}
