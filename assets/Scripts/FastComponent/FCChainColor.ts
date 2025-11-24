import { FastComponent } from "../Component/FastComponent";

const {ccclass, property, menu} = cc._decorator;

@ccclass('FCChainCollorHelper')
export class FCChainColorHelper
{
    @property( 
        {
            type: cc.Color
        }
    )
    color: cc.Color = cc.Color.WHITE;

    @property( 
        {
            min: 0
        }
    )
    duration: number = 0;

    @property(
        {
            min: 0
        }
    )
    pre_delay: number = 0;
}
let k =0;
@ccclass
@menu('Fast Component/Common/ChainColor')
export default class FCChainColor extends FastComponent
{
    @property( 
        {
            type: [FCChainColorHelper]
        }
    )
    chains: FCChainColorHelper[] = [];
    
    @property( 
        {
            
        }
    )
    loop: boolean = false;

    @property(
        {
            min: 0,
            type: cc.Integer,
        }
    )
    loop_time: number = 0; 

    _action: cc.Tween = null;
    
    check: number = 0;

    init()
    {
        this.check = k;
        k++;
        this._action = cc.tween(this.node);

        for(const ret of this.chains)
        {
            this._action.delay(ret.pre_delay).to(ret.duration, {color: ret.color})
        }
    }

    protected mechanic() 
    {
        console.log(`FC CHIAN COLOR: ${this.check}`);
        
        this._action.start();
    }

    preException(): void 
    {
    }
}
