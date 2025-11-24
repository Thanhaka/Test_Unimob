import { FCChainColorHelper } from "../FastComponent/FCChainColor";
import { oeh_reg } from "../Support/Decorators";
import { ObjectEventHandler } from "./Core/ObjectEventHandler";

const {ccclass, property} = cc._decorator;

export enum TargetType 
{
    OPTION,
    ON_COLLIDE
}

@oeh_reg('OEHChainColor')
@ccclass('OEHChainColor')
export default class OEHChainColor extends ObjectEventHandler 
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

    @property( 
        {
            type: cc.Enum(TargetType)
        }
    )
    target_type: TargetType = TargetType.OPTION;

    @property( 
        {
            type: cc.Node,
            visible() {return this.target_type === TargetType.OPTION}
        }
    )
    target: cc.Node = null; 

    _action: cc.Tween = null;

    init()
    {

    }

    public how_i_work: string;

    onEnter() 
    {

    }
    updater(dt: number) {
    }
    mechanic(other: cc.Node) 
    {
        if(this.target_type === TargetType.ON_COLLIDE) this._action = cc.tween(other);
        else this._action = cc.tween(this.target);
        

        for(const ret of this.chains)
        {
            this._action.delay(ret.pre_delay).to(ret.duration, {color: ret.color, opacity: ret.color.a})
        }

        this._action.start();
    }
    
    EUpdate(dt: number) {
    }
    preException(): void {
    }



}
