import OEHComponent from "../ObjectEventHandler/Core/OEHComponent";
import OEHChainScaling, { OEHChainHelper } from "../ObjectEventHandler/OEHChainScaling";
import { TACAwait } from "../TweeningAction/Conditions/TACAwait";
import { EditMode } from "../TweeningAction/Core/Editor/TAEditorMode";
import EXTRepeat from "../TweeningAction/Mechanic/EXTRepeat";
import EXTScaleV2 from "../TweeningAction/Mechanic/EXTScaleV2";
import TweeningComponent from "../TweeningAction/TweeningComponnet";
import { WizTTPLabelOutlineSetup, WizTTPLabelSetup } from "./WizTapToPlay";
import { WizzardCore } from "./WizzardCore";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Wizzard/Tap To Play V2')
export default class WizTapToPlayV2 extends WizzardCore
{
    @property( 
        {
            tooltip: ""
        }
    )
    surfix: string = "TTP";

    @property({ visible() {return true;} })
    private _node_name: string = "Background";

    @property({ visible() {return true;} })
    private _label_seting: WizTTPLabelSetup = new WizTTPLabelSetup();

    @property({ visible() {return true;} })
    private _label_outline_seting: WizTTPLabelOutlineSetup = new WizTTPLabelOutlineSetup();
    
    _e_init() 
    {

    }

    _e_update(dt: any) 
    {

    }

    _e_generation_func() 
    {
        this._construct_node();

        let label_node = new cc.Node(this.surfix + this._label_seting._label_name);

        let widget = label_node.addComponent(cc.Widget);
        this._construct_widget(widget);

        let label_outline = label_node.addComponent(cc.LabelOutline);
        this._construct_outline(label_outline);

        let label = label_node.getComponent(cc.Label);
        this._contstruct_label(label);

        this._construct_blink();

        this.node.addChild(label_node);
    }

    private _construct_node()
    {
        this.node.addComponent(cc.Sprite);
        this.node.name = this.surfix + this._node_name;
    }

    private _construct_blink()
    {
        let tc = this.node.addComponent(TweeningComponent);
        tc.previewer.edit_mode = EditMode.HIDE;
        let tac = tc.add_tac_preview_API('TACAwait');
        let ext = tc.add_ext_preview_API('EXTRepeat');
        let rp = ext.action as EXTRepeat;
        let n = rp.add_mechanic_by_id('EXTScaleV2');
        let p = rp.add_mechanic_by_id('EXTScaleV2');
        
        n.action = EXTScaleV2.N_DEFAULT();
        p.action = EXTScaleV2.P_DEFAULT();
    }

    private _construct_widget(widget: cc.Widget)
    {
        widget.isAlignTop = true;
        widget.isAlignBottom = true;
        widget.isAlignLeft = true;
        widget.isAlignRight = true;
    }

    private _contstruct_label(label: cc.Label)
    {
        label.string = this._label_seting._label_text;
        label.fontSize = this._label_seting._font_size_hight;
        label.lineHeight = this._label_seting._font_size_hight;
        label.verticalAlign = cc.Label.VerticalAlign.CENTER;
        label.horizontalAlign = cc.Label.HorizontalAlign.CENTER;
    }

    private _construct_outline(outline: cc.LabelOutline)
    {
        outline.color = this._label_outline_seting._color;
        outline.width = this._label_outline_seting._size;
    }

    preException(): void 
    {

    }

}
