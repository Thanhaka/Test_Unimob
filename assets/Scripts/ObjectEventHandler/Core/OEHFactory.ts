import {ObjectEventHandler} from "./ObjectEventHandler";
import {supporter} from "../../Support/Support";

const {ccclass, property} = cc._decorator;

@ccclass('OEHFactory')
export class OEHFactory
{
    private static _instance: OEHFactory = null;

    public static getInstance(): OEHFactory
    {
        if(OEHFactory._instance) return OEHFactory._instance;
        OEHFactory._instance = new OEHFactory();
        return OEHFactory._instance;
    }

    public register(id: string, creator: (name: string) => ObjectEventHandler)
    {
        supporter.Assert(!this.creators.has(id), "The class name: " + id + " is already registered.")
        this.creators.set(id, creator);
    }

    public create(id: string)
    {
        let it = this.creators.get(id);
        if(!it)
        {
            supporter.error("There is no `ObjectEventHandle` with id " + id + " in the creators list.")
            return null;
        }
        return it(id);
    }
    private constructor()
    {
        this.init();
    }

    private creators: Map<string, (name: string) => ObjectEventHandler>;

    public get getCreators()
    {
        return this.creators;
    }

    private init()
    {
        this.creators = new Map<string, (name: string) => ObjectEventHandler>();
    }
}

@ccclass('OEHRegister')
export default class OEHRegister<T extends ObjectEventHandler>
{
    constructor(id: string, constructor: new (name: string) => T)
    {
        let ret = new constructor(id);
        OEHFactory.getInstance().register(id, (name: string) => ret);
    }

}
