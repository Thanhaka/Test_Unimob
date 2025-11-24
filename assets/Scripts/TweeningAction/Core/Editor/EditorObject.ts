import { EOViewMode } from "../../../Component/ENUM";
import { supporter } from "../../../Support/Support";
import { ITAPreview } from "../Abstract/ITAPreview";
import { TAPreview } from "../Mechanic/Editor/TAPreview";
import { TAHelper } from "./TAHelper";

const {ccclass, property} = cc._decorator;

@ccclass('EditorObject')
export abstract class EditorObject 
{
    quick_hide()
    {
        this.view_mode = EOViewMode.OFF;
    }

    @property()
    _view_mode: EOViewMode = EOViewMode.CONTENTS;

    @property(
        {
            type: cc.Enum(EOViewMode)
        }
    )
    set view_mode(v: EOViewMode)
    {
        this._view_mode = v;
        //if(v === EOViewMode.BOTH || v === EOViewMode.CONTENTS)
        //{
        //    this.load_content_list();
        //    this.log("Reload all content list....")
        //}
        
    }

    get view_mode(): EOViewMode
    {
        return this._view_mode;
    }

    //@property(
    //    {
    //        visible() {return this.view_mode === EOViewMode.BOTH || this.view_mode === EOViewMode.CONTENTS}
    //    }
    //)
    //search_bar: string = "";

    @property(
        {
            tooltip: "The contents list of this object",
            readonly: true,
            type: [TAHelper],
            visible() {return this.view_mode === EOViewMode.CONTENTS || this.view_mode === EOViewMode.BOTH;}
        }
    )
    content_list: TAHelper[] = []

    @property( 
        {
            readonly: true,
            displayName: "#################",
            visible() 
            {
                if(this.view_mode === EOViewMode.OFF) return false;
                if(this.content_list.length <= 0) return false
                for(const ret of this.content_list)
                {
                    if(ret.add_me) return true;
                }
            }
        }
    )
    NULL_4: string = "##############################################################################################################################################"

    @property()
    _generate: boolean = false;

    @property(
        {
            visible() 
            {
                if(this.view_mode === EOViewMode.OFF) return false;
                if(this.content_list.length <= 0) return false
                for(const ret of this.content_list)
                {
                    if(ret.add_me) return true;
                }
            }
        }
    )
    set generate(v: boolean)
    {
        this._generate = v;
        if(v)
        {
            this.generate_controller();
            this.log("GENERATE ALL MARKED AS ASS OBJECT.")
        }
        
    }

    get generate()
    {
        return this._generate;
    }

    @property(
        {
            readonly: true,
            visible() 
            {
                if(this.view_mode === EOViewMode.OFF) return false;
                return this.view_mode === EOViewMode.BOTH;
            },
            displayName: "-----------------",
        }
    )
    NULL: string = "----------------------------------------------------------------------------------------------------------------------------------------------"

    @property()
    list: any[] = [];

    @property( 
        {
            readonly: true,
            displayName: "#################",
            visible() 
            {
                if(this.visible === EOViewMode.OFF) return false;
                if(this.list.length < 0) return false;
                for(const ret of this.list)
                {
                    if(ret.remove) return true;
                }
            },
        }
    )
    NULL_: string = "##############################################################################################################################################"


    @property()
    _acept_remove: boolean = false;

    @property(
        {
            visible() 
            {
                if(this.visible === EOViewMode.OFF) return false;
                if(this.list.length < 0) return false;
                for(const ret of this.list)
                {
                    if(ret.remove) return true;
                }
            },
            tooltip: "Remove button, check me to remove all the marked as remove object."
        }
    )
    set acept_remove(value: boolean)
    {
        this._acept_remove = value;
        if(value)
        {
            this.remove_controller();
            this.log("REMOVE ALL MARKED AS REMOVE OBJECT.");
        }
        
    }

    get acept_remove() {return this._acept_remove;}
    
    abstract updater(dt: number);

    chain_super_add_action<T extends ITAPreview>(target: TAHelper[], preview_target: T[], func: (id: string) => T)
    {
        for (const ret of target) 
        {
            if(ret.add_me && ret.add_confirm)
            {
                this.super_add_action(ret, preview_target, func);
            }
        }
    }

    /**
     * 
     * @param helper 
     * @param preview_target 
     * @param func 
     */
    super_add_action<T extends ITAPreview>(helper: TAHelper, preview_target: T[], func: (id: string) => T)
    {
        helper.reset();
        preview_target.push(func(helper.name));
    }



    abstract generate_controller();

    remove_controller()
    {
        if(this.acept_remove)
        {
            this.remove_action(this.list);
            this.acept_remove = false;
        }
    }

    auto_remove(target: ITAPreview[])
    {
        for(let i = 0; i < target.length; i++)
        {
            if(target[i].remove && target[i].remove_confirm)
            {
                cc.js.clear(target[i])
                target.splice(i, 1)
                return;
            }
        }

    }

    remove_action(target: ITAPreview[])
    {
        for(let i = target.length - 1; i >= 0; i--)
        {
            if(target[i].remove)
            {
                cc.js.clear(target[i]);
                target.splice(i, 1);
            }
        }
    }

    //update_content_list()
    //{
    //    if(!this.search_bar) {this.load_content_list(); return;}
    //    const vamps = this.content_list.filter( ret => 
    //        {
    //            if(ret.name.includes(this.search_bar)) return true;

    //            return false;
    //        })
    //    
    //        this.content_list = vamps;
    //}

    abstract load_content_list();

    log(...msg: any[])
    {
        Editor.log("[" + cc.js.getClassName(this) + "] Log: ", ...msg);
    }


}
