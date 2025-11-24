import { ExpertComponent } from "../../../Component/ExpertComponent";
import { game_support } from "../../../Support/GameSupport";
import { supporter } from "../../../Support/Support";
import { TACAwait } from "../../Conditions/TACAwait";
import { ITAObject } from "../Abstract/ITAObject";
import { TAConditions, _TAC_F_ } from "../Conditions/Abstract/TAContidions";
import { EXTObject, _ExtO_F_ } from "../Mechanic/Abstract/EXTObject";
import { TAHelper } from "./TAHelper";

const {ccclass, property, executeInEditMode} = cc._decorator;

@ccclass('SmartStorage')
@executeInEditMode
export default class SmartStorage extends ExpertComponent
{
    protected antiDuplicate: boolean = true;

    preException(): void 
    {

    }

    private static _instance: SmartStorage; 

    public static get_instance(): SmartStorage
    {
        //if(!SmartStorage._instance) SmartStorage._instance = new SmartStorage();
        return SmartStorage._instance;
    }

    _creator: Map<string, TAHelper[]> = new Map<string, TAHelper[]>();

    protected antiDuplicateFunction(): void 
    {
        game_support.antiDuplicateFunction(this.node, SmartStorage);
    }

    private static set_instance(instance: SmartStorage)
    {
        if(SmartStorage._instance) return;
        SmartStorage._instance = instance;
    }

    init()
    {
        if(!CC_EDITOR) this.destroy();
        SmartStorage.set_instance(this);

        this.reg_api<ITAObject>("EXT", _ExtO_F_.getCreators);
        this.reg_api<ITAObject>("TAC", _TAC_F_.getCreators);
    }

    register(id: string, vec: TAHelper[])
    {
        this._creator.set(id, vec);
    }

    reg_api<T extends ITAObject>(id: string, ret: Map<string, new () =>T>)
    {
        this.register(id, this.sload(ret));
    }

    sload<T extends ITAObject>(ret: Map<string, new () => T>)
    {
        let temp:TAHelper[] = []
        if(temp.length != ret.size)
        {
            temp = []
            ret.forEach( (v, i) =>
            {
                temp.push(TAHelper.create(new v()));
            }) 
        }
        return temp;
    }

    protected update(dt: number): void 
    {
        if(CC_EDITOR)
        {

        }
    }
}