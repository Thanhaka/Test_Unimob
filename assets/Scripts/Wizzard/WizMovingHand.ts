import FCMovingHand from "../FastComponent/FCMovingHand";
import { WizzardCore } from "./WizzardCore";

const {ccclass, property, menu} = cc._decorator;

@ccclass('WizMovingHandSetup')
class WizMovingHandSetup
{
    @property({ visible() {return true;}, min: 0 })
    _moving_distance: number = 50;

    @property({ visible() {return true;}, min: 0 })
    _duration: number = 0.75;
}

@ccclass
@menu('Wizzard/Moving Hand')
export default class WizMovingHand extends WizzardCore
{
    @property({ visible() {return true;} })
    _hand_setup: WizMovingHandSetup = new WizMovingHandSetup();

    _e_init() 
    {

    }

    _e_update(dt: any) 
    {

    }

    _e_generation_func() 
    {
        this._construct_hand();
    }

    private _construct_hand()
    {
        this.node.name = "MovingHandParent";

        let hand = new cc.Node("MovingHand");
        hand.addComponent(cc.Sprite);

        let hc = hand.addComponent(FCMovingHand);
        //hc.duration = this._hand_setup._duration;
        //hc.length = this._hand_setup._moving_distance;
        hc.isStartup = true;

        this.node.addChild(hand);
    }

    preException(): void 
    {

    }

}
