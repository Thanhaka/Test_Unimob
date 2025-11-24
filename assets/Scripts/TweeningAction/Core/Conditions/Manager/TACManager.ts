import { supporter } from "../../../../Support/Support";
import { TAConditions } from "../Abstract/TAContidions";

const {ccclass, property} = cc._decorator;

@ccclass('TACManager')
export default class TACManager
{
    @property( 
        {
            type: [TAConditions]
        }
    )
    conditions: TAConditions[] = [];

    init()
    {
        for(const ret of this.conditions) 
        {
            ret.init();
        }
    }

    update(dt: number)
    {
        for(const ret of this.conditions) 
        {
            ret.update(dt)
        }
    }

    is_passing(): boolean
    {
        for(const ret of this.conditions)
        {
            if(ret._is_passing)
            {
                //supporter.log("[TACManager] Log: Passing condition at ", ret);
                ret.execute_reset();
                return true;
            }
        }
        return false;
    }

    enter_collision(other: cc.Collider, self: cc.Collider)
    {
        this.conditions.forEach(value => value.enter_collision(other, self));
    }
}
