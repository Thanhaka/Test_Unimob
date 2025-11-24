import { EOViewMode, VDir } from "../../../Component/ENUM";
import { supporter } from "../../../Support/Support";
import { EXTObject, _ExtO_F_ } from "../Mechanic/Abstract/EXTObject";
import { TAPreview } from "../Mechanic/Editor/TAPreview";
import { EditorObject } from "./EditorObject";
import SmartStorage from "./SmartStorage";
import { TAHelper } from "./TAHelper";

const {ccclass, property} = cc._decorator;

@ccclass('EXTEditor')
export default class EXTEditor extends EditorObject 
{
    @property(
        {
            override: true,
            visible() 
            {
                return this.view_mode === EOViewMode.BOTH || this.view_mode === EOViewMode.LIST
            },
            type: [TAPreview]
        }
    )
    list: TAPreview[] = [];

    updater(dt: number) 
    {
        for(const ret of this.list)
        {
            ret.e_update(dt);
        }

        this.load_content_list();
        //this.update_content_list();

        this.chain_super_add_action<TAPreview>(this.content_list, this.list, (id: string) => {return TAPreview.create(id)})

        this.auto_remove(this.list);

        //this.generate_controller();
        //this.remove_controller();
        this.auto_sort_mechanic();
    }

    load_content_list()
    {
        let ret = _ExtO_F_.getCreators;
        if(this.content_list.length != ret.size)
        {
            this.content_list = [];
            ret.forEach( (v, i) =>
            {
                this.content_list.push(TAHelper.create(new v()));
            }) 
        }
        //this.content_list = SmartStorage.get_instance()._creator.get("EXT")
    }

    auto_sort_mechanic()
    {
        for(let i = 0; i < this.list.length; i++)
        {
            let ret = this.list[i];
            if(ret.dir != VDir.NONE)
            {
                switch(ret.dir)
                {
                    case VDir.UP:
                        this.list = supporter.sortTwoElementsInArray(this.list, i, i - 1);
                        break;
                    case VDir.DOWN:
                        this.list = supporter.sortTwoElementsInArray(this.list, i, i + 1);
                        break;
                }
                ret.dir = VDir.NONE;
                return;
            }
        }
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
                    this.super_add_action(ret, this.list, (id: string) => {return TAPreview.create(id)})
                }
            }
        }
    }

    convert_list_to_action()
    {
        let ret: EXTObject[] = [];    
        for(const temp of this.list)
        {
            ret.push(temp.action);
        }
        return ret;
    }

    add_by_id(id: string)
    {
        let temp = TAPreview.create(id);
        if(temp)
        {
            this.list.push(temp);
            return temp;
        }
        return null;
    }
    
}
