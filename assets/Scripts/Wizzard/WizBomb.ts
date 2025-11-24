import SFXHelper from "../Extend/SFXHelper";
import { WizzardCore } from "./WizzardCore";

const {ccclass, property, menu} = cc._decorator;

@ccclass('WizBombHelper')
class WizBombHelper
{
    @property(
        {
            
        }
    )
    sprite: string = "object/bomb";

    @property(
        {
            type: [String]
        }
    )
    groups_target: string[] = [];

    @property(
        {
            min: 0
        }
    )
    explosion_timer: number = 1;

    @property(
        {
            type: SFXHelper
        }
    )
    sfx: SFXHelper = new SFXHelper();

}

@ccclass
@menu('Wizzard/Bomb')
export default class WizBomb extends WizzardCore
{
    _e_init() 
    {
    }

    _e_update(dt: any) 
    {

    }

    _e_generation_func() 
    {

    }

    preException(): void 
    {
    }
}
