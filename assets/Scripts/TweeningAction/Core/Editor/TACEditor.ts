import { EOViewMode } from "../../../Component/ENUM";
import { _TAC_F_ } from "../Conditions/Abstract/TAContidions";
import { TACPreview } from "../Conditions/Editor/TACPreview";
import TACManager from "../Conditions/Manager/TACManager";
import { EditorObject } from "./EditorObject";
import SmartStorage from "./SmartStorage";
import { TAHelper } from "./TAHelper";

const {ccclass, property} = cc._decorator;

@ccclass('TACEditor')
export default class TACEditor extends EditorObject
{
    @property(
        {
            type: [TACPreview],
            override: true,
            visible() 
            {
                return this.view_mode === EOViewMode.BOTH || this.view_mode === EOViewMode.LIST
            },
        }
    )
    list: TACPreview[] = [];

    updater(dt: number) 
    {
        for(const ret of this.list)
        {
            ret.e_update(dt);
        }

        this.load_content_list();
        //this.update_content_list();

        this.chain_super_add_action<TACPreview>(this.content_list, this.list, (id: string) => {return TACPreview.create(id)})

        this.auto_remove(this.list);

        //this.generate_controller();
        //this.remove_controller();
    }

    load_content_list()
    {
        let ret = _TAC_F_.getCreators;
        if(this.content_list.length != ret.size)
        {
            this.content_list = [];
            ret.forEach( (v, i) =>
            {
                this.content_list.push(TAHelper.create(new v()));
            }) 
        }
        //this.content_list = SmartStorage.get_instance()._creator.get("TAC");
    }

    generate_controller() 
    {
        if(this.generate)
        {
            this.generate = false;
            this.view_mode = EOViewMode.CONTENTS;

            for(const ret of this.content_list)
            {
                if(ret.add_me)
                {
                    this.super_add_action(ret, this.list, (id: string) => {return TACPreview.create(id)})
                }
            }
        }
    }

    convert_conditions_to_manager()
    {
        let ret: TACManager = new TACManager();
        for(const temp of this.list)
        {
            ret.conditions.push(temp.action);
        }
        return ret;
    }

    add_by_id(id: string)
    {
        let temp = TACPreview.create(id);
        if(temp)
        {
            this.list.push(temp);
            return temp;
        }
        return null;
    }
}

