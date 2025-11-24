import { BaseMasterClass } from "../../../Component/ExpertComponent";
import { supporter } from "../../../Support/Support";
import { EXTObject } from "../Mechanic/Abstract/EXTObject";

const {ccclass, property} = cc._decorator;

export default class TweeningFactory extends BaseMasterClass
{
    preException(): void 
    {

    }

    _log: string = "[TweeningFactory] Log: ";
/**
 * # STATIC
 */

    /**
     * | The instance of the Factory
     * @private
     */
    private static _instance: TweeningFactory = null;

    public static getInstance(): TweeningFactory
    {
        if(TweeningFactory._instance) return TweeningFactory._instance;
        TweeningFactory._instance = new TweeningFactory();
        return TweeningFactory._instance;
    }

/**
 * # PROPERTIES 
 */
    /**
     * 
     */
    private _creator: Map<string, new () => EXTObject>;

/**
 * # FUNCS
 */

    /**
     * | Constructor.
     * @private 
     */
    private constructor()
    {
        super();
        this._init();
    }

    /**
     * | Initialize function. 
     * @private
     */
    private _init()
    {
        this._creator = new Map<string, new () => EXTObject>();
    }

    public get get_creator() 
    {
        return this._creator;
    }

    public register(id: string, creator: new () => EXTObject)
    {
        this.assert(!this._creator.has(id), "The class name: " + id + " is already registered.")
        this._creator.set(id, creator);
    }

    public create(id: string)
    {
        let it = this._creator.get(id);
        if(!it)
        {
            supporter.error("There is no `ObjectEventHandle` with id " + id + " in the creators list.")
            return null;
        }
        return new it();
    }
}
