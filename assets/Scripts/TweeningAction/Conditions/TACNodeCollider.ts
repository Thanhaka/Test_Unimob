import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";
import { TACollider } from "./TACCollider";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_TAC_S_)
@ccclass('TACNodeCollider')
export default class TACNodeCollider extends TACollider
{
    _descripton: string = "Triggered after collided to the given node.";

    @property(
        {
            type: [cc.Node],
            override: true
        }
    )
    target: cc.Node[] = [];

    protected check_pass(other: cc.Collider, self: cc.Collider): boolean 
    {
        return supporter.quickFindArray(other.node, this.target);
    }
}
