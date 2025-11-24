import {ExpertComponent} from "../Component/ExpertComponent";
import executeInEditMode = cc._decorator.executeInEditMode;

const {ccclass, property} = cc._decorator;

enum PriceType
{
    MONEY,
    ADS
}
@ccclass('SkinSupport')
class SkinSupport
{
    @property({type: String, readonly: true})
    name: string = ""

    @property({type: cc.Enum(PriceType)}) price_type: PriceType = PriceType.MONEY;

    @property({min: 0, visible(){return this.price_type === PriceType.MONEY}})
    price: number = 0;

    constructor(name: string) {
        this.name = name;
    }

}

@ccclass("SkeConstructor")
class SkeConstructor
{
    @property({})
    view: boolean = true;

    @property(
        {
            type: sp.SkeletonData,
            visible(){return this.view}
        }
    )
    spine: sp.SkeletonData = null

    @property(
        {
            type: [SkinSupport],
            visible(){return this.view}
        }
    )
    skins: SkinSupport[] = []
}
@ccclass
@executeInEditMode()
export default class SpineReader extends cc.Component
{

    @property({visible(){return !this.loaded}})
    gen: boolean = false;
    @property(
        {
            type: [SkeConstructor]
        }
    )
    sc: SkeConstructor[] = []
    preException(): void {
    }

    update(dt: number)
    {

        if(CC_EDITOR && this.gen)
        {
            this.gen = false;
            for(const ret of this.sc)
            {
                ret.skins = []
                let temp = ret.spine.skeletonJson["skins"];
                for(const dir of temp)
                {
                    ret.skins.push(new SkinSupport(dir.name))
                }
            }
        }
    }

}
