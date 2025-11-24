import SyncPosition from "../Sync/SyncPosition";
import SyncSpine from "../Sync/SyncSpine";

const {ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
@executeInEditMode
@menu('Wizzard/Spine')
export default class WizSpine extends cc.Component 
{
    @property(
        {
            visible() {return !this.done;}
        }
    )
    generate: boolean = false;

    @property( 
        {
            type: sp.Skeleton,
            visible() {return !this.done;}
        }
    )
    target: sp.Skeleton = null;

    @property( 
        {

            visible() {return !this.done;}
        }
    )
    node_name: string = "DUPLICATE";


    @property( 
        {

            visible() {return !this.done;}
        }
    )
    target_default_skin: string = "default";

    @property(
        {
            type: [String],

            visible() {return !this.done;}
        }
    )
    duplicate_parts: string[] = [];

    @property(
        {
            visible() {return !this.done;}
        }
    )
    force_update: boolean = false;

    @property( 
        {
            visible() {return !this.done;}
        }
    )
    view_all_slots: boolean = true;

    @property(
        {
            readonly: true,
            visible() {if(this.done) return false; return this.view_all_slots},
            type: [String]
        }
    )
    all_slots: string[] = [];

    @property( 
        {
            visible() {return this.done;},
        }
    )
    done: boolean = false;

    @property(
        {type: cc.Integer,
            visible() {return !this.done;}
    })
    zIndex: number = 0;

    _self_spine: sp.Skeleton = null;
    @property({
        visible() {
            return false;
        },
    })
    _editor_node: cc.Node = null;
    _ready_to_reset: boolean = false;

    protected update(dt: number): void 
    {
        if(CC_EDITOR)
        {
            this._update_view_slot();

            if(this.generate && this.target)
            {
                this.generate = false;
                this.done = true;
                this._ready_to_reset = true;
                this._full_action();
            }
            if(this._ready_to_reset)
            {
                if(!this.done)
                {
                    this._ready_to_reset = false;
                    this._clean_editor();
                }
            }
        }
        else
        {
            if(this.done)
            {
                this._clean_editor();
                this._full_action();
                //this._clean();

            }
        }
    }

    _full_action()
    {
        this._action();
        //this._clean();
    }
    _clean()
    {
        this.node.removeComponent(this);
    }

    _clean_editor()
    {
        if(this._editor_node) this._editor_node.removeFromParent(true);
    }

    _force_()
    {
        if(this.force_update)
        {
            //this._self_spine.node.addComponent(SyncSpine);
            //let ss = this._self_spine.node.addComponent(SyncSpine);
            //ss.target = this.target;
            //ss.self = this._self_spine;
            let x =this._self_spine.node.addComponent(SyncPosition);
            x.target = this.target.node;
            let y = this._self_spine.node.addComponent(SyncSpine);
            y.target = this.target;
            y.self = this._self_spine;
        }
    }

    _action()
    {
        this._node_generate(); 
        this._spine_generate(this._self_spine)
        this._duplicate_slot_spine(this._self_spine);
        this._force_();
        
    }

    _node_generate()
    {
        let node = new cc.Node(this.node_name);
        this.node.parent.addChild(node);

        node.zIndex = 10;
        node.scaleX = this.node.scaleX;
        node.scaleY = this.node.scaleY;

        this._self_spine = node.addComponent(sp.Skeleton);
        node.setPosition(this.node.getPosition());
        this._editor_node = node;
    }

    _spine_generate(spine: sp.Skeleton)
    {
        spine.skeletonData = this.target.skeletonData;
        spine.defaultSkin = this.target_default_skin;
        spine.loop = this.target.loop;
    }

    _duplicate_slot_spine(target: sp.Skeleton)
    {
        for(const ret of this.duplicate_parts)
        {
            this._duplicate_one_slot(target, ret, this.target);
        }
        for(const ret of this.all_slots){
            for(const ret1 of this.duplicate_parts){
                if(ret != ret1){
                
                }
            }
        }
    }

    _duplicate_one_slot(target: sp.Skeleton, slot_name: string, container: sp.Skeleton)
    {
        let container_slot = container.findSlot(slot_name);
        let target_slot = target.findSlot(slot_name);
        let container_att = container_slot.getAttachment();
        target_slot.setAttachment(container_att);
    }

    _turn_off_slot(target: sp.Skeleton, slot_name: string, container: sp.Skeleton){

    }

    _update_view_slot()
    {
        if(this.target && this.view_all_slots)//&& this.reupdate_view_slots)
        {
            let slots = this.target.skeletonData.getRuntimeData().slots;
            this.all_slots = [];
            for(const ret of slots)
            {
                this.all_slots.push(ret.name);
            }
        }
    }
}
