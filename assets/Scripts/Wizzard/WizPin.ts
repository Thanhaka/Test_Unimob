import { MainPinClickHelper, MainPinHelper } from "../Component/ExtendObjects";
import MainPin from "../Object/Pin/MainPin";
import { WizzardCore } from "./WizzardCore";

const {ccclass, property, menu} = cc._decorator;

@ccclass("WizPinParentHelper")
class WizPinParentHelper
{
    @property( 
        {
            tooltip: "The name of the node that contain `MainPin` Component.",
        }
    )
    name: string = "Pin";
}

@ccclass("WizGlowPinHelper")
class WizGlowPinHelper extends WizPinParentHelper
{
    name: string = "Glow";

    @property(
        {
            tooltip: "The target dir of the `spriteFrame`."
        }
    )
    texture_dir: string = "pins/glow"

}

@ccclass("WizPinMainHelper")
class WizMainPinHelper extends WizGlowPinHelper 
{
    name: string = "MainPin";
    texture_dir: string = "pins/main";

    @property(
        {
            type: MainPinHelper
        }
    )
    extend: MainPinHelper = new MainPinHelper();

    @property( 
        {
            type: MainPinClickHelper
        }
    )
    clicker: MainPinClickHelper = new MainPinClickHelper();
}



@ccclass
@menu('Wizzard/Pin')
export default class WizPin extends WizzardCore
{
    @property( 
        {
            type: WizPinParentHelper
        }
    )
    parent_setup: WizPinParentHelper = new WizPinParentHelper();

    @property( 
        {
            type: WizMainPinHelper 
        }
    )
    main_pin_setup: WizMainPinHelper = new WizMainPinHelper();

    @property({
        type: Boolean
    })
    use_Glow: boolean = true;

    @property( 
        {
            type: WizGlowPinHelper,
            visible() {
                return this.use_Glow;
            },
        }
    )
    glow_setup: WizGlowPinHelper = new WizGlowPinHelper();

    _main_pin_temp: cc.Node = null;

    _e_init() 
    {

    }
    
    _e_update(dt: any) 
    {
    
    }

    _e_generation_func() 
    {
        this._parent_setup(); 
        this._main_pin_setup();
        if (this.use_Glow)
            this._glow_setup();
    }

    _parent_setup()
    {
        this.node.name = this.parent_setup.name;
    }

    _main_pin_setup()
    {
        this._main_pin_temp = new cc.Node(this.main_pin_setup.name);
        let mp = this._main_pin_temp.addComponent(MainPin);

        mp.extend = this.main_pin_setup.extend;
        mp.clicker = this.main_pin_setup.clicker;

        let sp = this._main_pin_temp.getComponent(cc.Sprite);

        cc.resources.load(this.main_pin_setup.texture_dir, cc.SpriteFrame, (err, data) => 
        {
            if(err) Editor.error(err);

            sp.spriteFrame = data as cc.SpriteFrame;
        });

        this.node.addChild(this._main_pin_temp);
    }

    _glow_setup()
    {
        let glow = this._main_pin_temp.children[0];

        glow.name = this.glow_setup.name;

        let sp = glow.getComponent(cc.Sprite);

        cc.resources.load(this.glow_setup.texture_dir, cc.SpriteFrame, (err, data) => 
        {
            if(err) { Editor.error(err) } ;

            sp.spriteFrame = data as cc.SpriteFrame;
        });
    }

    preException(): void 
    {

    }

}
