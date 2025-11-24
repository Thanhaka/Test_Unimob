import { e_gfm_reg } from "../../Support/Decorators";
import { EXTObject, _ExtO_S_ } from "../Core/Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

@ccclass('TargetColor')
export class TargetColor{

    @property(Number)
    duration: number = 0;

    @property(cc.Color)
    targetColor: cc.Color = cc.Color.WHITE;

    constructor(duration, targetColor){
        this.duration = duration;
        this.targetColor = targetColor;
    }

    getAction(action: cc.Tween<any>): cc.Tween<any>{
        action.to(this.duration, {opacity: this.targetColor.a, color: cc.color(this.targetColor.r, this.targetColor.g, this.targetColor.b)})
        return action;
    }
}

@ccclass('NodeChangeColor')
export class NodeChangeColor{

    @property(cc.Node)
    targetNode : cc.Node = null;

    @property([TargetColor])
    arrayColor: TargetColor[] = [new TargetColor(0,cc.Color.WHITE)];

    _action_: cc.Tween<any> = null;

    getAction(){
        this._action_ = cc.tween(this.targetNode);
        for(const ret of this.arrayColor){
            this._action_ = ret.getAction(this._action_);
        }
    }
}

@ccclass('ArrayObjectChangeColor')
export class ArrayObjectChangeColor{

    @property([NodeChangeColor])
    arrayNode: NodeChangeColor[] = [];

    getAction(action: cc.Tween<any>): cc.Tween<any>{
        for (const ret of this.arrayNode) ret.getAction();
        action.call( () => {for (const ret of this.arrayNode) ret._action_.start()});
        return action;

    }
}


@e_gfm_reg(_ExtO_S_)
@ccclass('EXTChangeListColor')
export default class EXTChangeListColor extends EXTObject {
    _descripton: string = "This script be created to change a list color in another node if you like 'lmao'!";
    
    @property({
        type: Number,
        tooltip: "this element be created to don't need use dumb shit EXTDelay"
    })
    delay: number = 0;

    @property(ArrayObjectChangeColor)
    target: ArrayObjectChangeColor = new ArrayObjectChangeColor();
    
    protected _gen(action: cc.Tween<any>): cc.Tween<any> {
        action.delay(this.delay);
        action = this.target.getAction(action);
        return action;
    }

}

