import { ExpertComponent } from "../Component/ExpertComponent";
import { game_constant } from "../Config/GameConstant";
import { game_support } from "../Support/GameSupport";
import { ExpFraction } from "../Support/Math/Fraction";

const {ccclass, property} = cc._decorator;

@ccclass
export default class TestYourLuck extends ExpertComponent 
{
    preException(): void 
    {
    }

    @property(
        {
            min: 0,
            max: 100
        }
    )
    rate: number = 50;

    @property(
        {
            min: 1,
            type: cc.Integer
        }
    )
    num: number = 1;

    result: {luck: number, rate: boolean, total: number }[] = [];

    f!: ExpFraction;

    protected init(): void 
    {
        this.f = ExpFraction.create_from_decimal(this.rate/100);   
    }

    execute()
    {
        let w = 0;
        let l = 0;
        for(let i = 0; i < this.num; i++)
        {
            let ret = game_support.f_gacha(this.f);
            this.result.push(ret);
            if(ret.rate) w++;
            else l++;
        }

        if(w > l) console.log("WIN", w + " / "+ l)
        else if (w === l) console.log("DRAW",)
        else console.log("LOSE", w + " / " + l)
        
    }

}
