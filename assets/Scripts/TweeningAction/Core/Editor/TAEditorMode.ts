import { VDir } from "../../../Component/ENUM";
import { supporter } from "../../../Support/Support";
import { ITAPreview } from "../Abstract/ITAPreview";
import { _TAC_F_ } from "../Conditions/Abstract/TAContidions";
import { TACPreview } from "../Conditions/Editor/TACPreview";
import TACManager from "../Conditions/Manager/TACManager";
import { EXTObject, _ExtO_F_ } from "../Mechanic/Abstract/EXTObject";
import { TAPreview } from "../Mechanic/Editor/TAPreview";
import EXTEditor from "./EXTEditor";
import TACEditor from "./TACEditor";
import { TAHelper } from "./TAHelper";

const {ccclass, property} = cc._decorator;

export enum EditMode
{
    HIDE,
    MECHANIC,
    CONDITION,
    BOTH
}

@ccclass("TAEditorMode")
export class TAEditorMode
{

/**
 * # ALL EDITABLE VARIABLES  
 * | Declare all variables that can be edited in the editor.
 */    

    /**
     * @description
     * | Turn on of the editor menu.
     */
    @property( 
        {
            tooltip: "Select the edit mode.",
            type: cc.Enum(EditMode),
            visible() 
            {
                if(this.hide) return false;
                return true;
            }

        }
    )
    edit_mode: EditMode = EditMode.CONDITION;

    @property( 
        {
            readonly: true,
            visible() {return this.edit_mode !== EditMode.HIDE},
            displayName: "_________________"
        }
    )
    N_: string = "______________________________________________________________________________________________________________________________________________"

    @property(
        {
            type: TACEditor,
            displayName: "Condition-Editor",
            visible() {return this.edit_mode === EditMode.CONDITION || this.edit_mode === EditMode.BOTH}
        }
    )
    tac_editor: TACEditor = new TACEditor();

    @property( 
        {
            readonly: true,
            visible() {return this.edit_mode === EditMode.BOTH},
            displayName: "+++++++++++++++++"
        }
    )
    NULL_: string = "++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++"

    @property(
        {
            type: EXTEditor,
            displayName: "Mechanic-Editor",
            visible() {return this.edit_mode === EditMode.MECHANIC || this.edit_mode === EditMode.BOTH}
        }
    )
    ext_editor: EXTEditor = new EXTEditor();

    updater(dt: number)
    {
        switch(this.edit_mode)
        {
            case EditMode.MECHANIC:
                this.ext_editor.updater(dt);
                break;
            case EditMode.CONDITION:
                this.tac_editor.updater(dt);
                break;
            case EditMode.BOTH:
                this.ext_editor.updater(dt);
                this.tac_editor.updater(dt);
                break;
        }
    }

    convert_list_to_action()
    {
        return this.ext_editor.convert_list_to_action();
    }

    convert_conditions_to_manager()
    {
        return this.tac_editor.convert_conditions_to_manager();
    }

    add_ext_by_id(id: string)
    {
        return this.ext_editor.add_by_id(id);
    }

    add_tac_by_id(id: string)
    {
        return this.tac_editor.add_by_id(id);
    }
}