import requireComponent = cc._decorator.requireComponent;
import {ExpertComponent} from "../Component/ExpertComponent";
import executeInEditMode = cc._decorator.executeInEditMode;
import {game_constant} from "../Config/GameConstant";
import EventHandler = cc.Component.EventHandler;
import {supporter} from "../Support/Support";
import { TouchManager } from "../Touch/TouchManager";
import { SupremePortal, TargetPlatform } from "./SupremePortal";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@requireComponent(cc.Button)
@executeInEditMode()
@menu('Playable/Mraid-Opener')
export default class MraidOpener extends ExpertComponent
{
    _log: string = "[MraidOpener] Log: ";

    @property(
        {
            type: cc.Button
        }
    )
    button: cc.Button = null;

    @property(
        {
            visible() {return !this.lock;}
        }
    )
    mraid: string = "`Mraid Link`"

    @property( 
        {
            tooltip: "Prevent changing the mraid link.",
            visible() {return !!this.mraid}
        }
    )
    lock: boolean = false;

    preException(): void
    {
        this.assert(!!this.mraid, "Mraid link can not be empty");
    }

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.selfSetup();
            this._lockLink();
        }
    }

    @property({readonly: true, visible() {return true;}})
    _linkTemp: string = "";

    static _instance: MraidOpener = null; 

    static getInstance(): MraidOpener  
    {
        return MraidOpener._instance;
    }

    init()
    {
        MraidOpener._instance = this;
    }

    _lockLink()
    {
        if(this.lock && !!this._linkTemp)
        {
            this.mraid = this._linkTemp;
        }
        else 
        {
            if(!!this.mraid)
            {
                if(this.mraid != this._linkTemp)
                {
                    this._linkTemp = this.mraid;
                }
            }
            else 
            {
                this.lock = false;
            }
        }
    }

    selfSetup()
    {
        if(!this.button) this.button = this.node.getComponent(cc.Button);   //< Because we force this `Component` must contain a `Button` component, so we can get the button through this `Component's Node`.
        else if(!this.button.target) {
            this.button.target = this.node;     //< If we have the button, we can set it target to be this `Node`.
            this.button.target.setContentSize(game_constant.getVisibleSize(1.5, 1.5)) //< Because this node is now the button target Node, so we have to resize it to make it bigger than the screen size to make the user click to `Mraid` event in anywhere on the screen.

            //{ Self create `Click Event` for this button
            let event = new EventHandler();
            event.component = "MraidOpener";
            event.target = this.node;
            event.handler = "execute"
            this.button.clickEvents[0] = (event)
            //}
        }
    }


    disable()
    {
        this.node.active = false;
    }

    enable()
    {
        TouchManager.instance.node.active = false;
        this.node.active = true;
    }

    execute()
    {
        switch(SupremePortal.instance().mraid.target_platform){
            case TargetPlatform.APPLOVIN:
                // @ts-ignore
                mraid.open(this.mraid);
                break;
            case TargetPlatform.MINTEGRAL:
                SupremePortal.instance().minter_end();
                // @ts-ignore
                window.install && window.install();
                break;
            case TargetPlatform.UNITY:
                // @ts-ignore
                mraid.open(this.mraid);
                break;
        }
        return;
    }

}
