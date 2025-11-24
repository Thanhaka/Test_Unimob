import { WizzardCore } from "./WizzardCore";
import Wizzard from "./WizzardSpine";

const {ccclass, property} = cc._decorator;

@ccclass
export default class WizNotify extends WizzardCore
{
    @property()
    text: string = "";

    @property(cc.Label)
    label: cc.Label = null;

    _e_init() 
    {
        this.label = this.node.addComponent(cc.Label);
        this.label.string = this.text;
    }

    _e_update(dt: any) 
    {

    }

    _e_generation_func() 
    {
        cc.tween(this.node).to(0.25, {scale: 3}).to(1, {scale: 0}).removeSelf().start();
    }

    preException(): void 
    {
    }

}
