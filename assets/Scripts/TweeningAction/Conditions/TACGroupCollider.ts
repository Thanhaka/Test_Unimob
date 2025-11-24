import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";
import { TACollider } from "./TACCollider";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_TAC_S_)
@ccclass('TACGroupCollider')
export default class TACGroupCollider extends TACollider
{
    _descripton: string = "Triggered after collided to the node that has the same group as the given group.";

    @property(
        {
            type: [String],
            override: true
        }
    )
    target: string[] = [];
   
    protected check_pass(other: cc.Collider, self: cc.Collider): boolean 
    {
        return supporter.quickFindArray(other.node.group, this.target);
    }
}


