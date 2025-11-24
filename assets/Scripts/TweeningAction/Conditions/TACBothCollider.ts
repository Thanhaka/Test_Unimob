import { e_gfm_reg } from "../../Support/Decorators";
import { supporter } from "../../Support/Support";
import { TAConditions, _TAC_S_ } from "../Core/Conditions/Abstract/TAContidions";

const {ccclass, property} = cc._decorator;

@e_gfm_reg(_TAC_S_)
@ccclass('TACBothCollider')
export default class TACBothCollider extends TAConditions
{
    @property(
        {
            type: [String]
        }
    )
    groups: string[] = []
   
    @property(
        {
            displayName: "----------------------",
            readonly: true
        }
    )
    NULL: string = "-----------------------------------------------------------------------------------------------------------------------"
   
    @property(
        {
            type: [cc.Node]
        }
    )
    target_node: cc.Node[] = [];
   
    @property(
        {
            type: cc.Integer,
            min: 0,
            tooltip: "Determines the amount of time this condtion should be collided to to trigger the condition."
        }
    )
    collide_num: number = 0;
   
    _descripton: string = "Triggered after collided to the certain target.";
   
    protected do_reset() 
    {
        this._collided_num = 0;
    }

    public init() 
    {
   
    }

    public update(dt: number) 
    {
   
    }

    public enter_collision(other: cc.Collider, self: cc.Collider): void 
    {
        if(supporter.quickFindArray(other.node.group, this.groups) || supporter.quickFindArray(other.node, this.target_node))
        {
            this._pass_collide();
            return;
        }
    }

    _collided_num: number = 0;

    private _pass_collide()
    {
        this._collided_num++;
        if(this.collide_num <= 0 || this._collided_num >= this.collide_num)
        {
            this.pass();
            return;
        }
    }
}


