import OEHComponent from "../ObjectEventHandler/Core/OEHComponent";
import OEHChainScaling, { OEHChainHelper } from "../ObjectEventHandler/OEHChainScaling";
import { WizzardCore } from "./WizzardCore";

const {ccclass, property, menu} = cc._decorator;

@ccclass('WizTTPLabelSetup')
export class WizTTPLabelSetup
{
    @property({ visible() {return true;} })
    _label_name: string = "Label";

    @property({ visible() {return true;} })
    _label_text: string = "TAP TO PLAY";

    @property({ visible() {return true;} })
    _font_size_hight: number = 50;
}

@ccclass('WizTTPLabelOutlineSetup')
export class WizTTPLabelOutlineSetup 
{
    @property({ visible() {return true;}, type: cc.Color })
    _color: cc.Color = cc.Color.BLACK;

    @property({ visible() {return true;} })
    _size: number = 2;

}

@ccclass
@menu('Wizzard/Tap To Play')
export default class WizTapToPlay extends WizzardCore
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
        let oeh_comp = this.node.addComponent(OEHComponent);
        let pv = oeh_comp._create_preview_container_API();
        let cs = pv._add_object_API("OEHChainScaling");

        let tcs = cs as OEHChainScaling;
        let s = OEHChainHelper.N_DEFAULT();
        let p = OEHChainHelper.P_DEFAULT();

        tcs.actions.push(s);
        tcs.actions.push(p);
        tcs.startup = true;
        tcs.loop = true;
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
