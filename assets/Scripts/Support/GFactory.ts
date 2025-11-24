import { AFactory } from "./AFactory";
import { supporter } from "./Support";

export class GFactory<T> extends AFactory 
{
    public create(id: string) 
    {
        let it = this._creator.get(id);
        if(!it)
        {
            this._error("There is no object with id: " + id + " in the creators list.");
            return null;
        }
        return new it();
    }

    protected _init() 
    {
        this._creator = new Map<string, new () => T>();
    }

    protected _creator: Map<string, new() => T>;

    public register(id: string, creator: new () => T)
    {
        this._assert(!this._creator.has(id), "The class name: " + id + " is already registered.")
        this._creator.set(id, creator)
    }

    public get getCreators()
    {
        return this._creator;
    }

}

export class GFactoryManager
{
    public register<T>(id: string)
    {
        if(!supporter.Warn(!this._creator.has(id), "[GFactoryManager] Log: The class name: " + id + " is already registered")) return;
        this._creator.set(id, new GFactory<T>)
    }

    public getCreator(id: string)
    {
        let it = this._creator.get(id);
        if(!it)
        {
            supporter.error("There is no object with id: " + id + " in the creators list.");
            return null;
        }
        return it;
    }

    public safeGetCreator<T>(id: string)
    {
        let it = this._creator.get(id);
        if(!it)
        {
            this.register<T>(id);
            return this.safeGetCreator<T>(id);
        }
        return it;
    }

    private _creator: Map<string, GFactory<any>>;

    private constructor()
    {
        this._creator = new Map<string, GFactory<any>>();
    }

    private static _instance: GFactoryManager = null;

    public static getInstance()
    {
        if(!GFactoryManager._instance) GFactoryManager._instance = new GFactoryManager();
        return GFactoryManager._instance;
    }

    public get getCreators()
    {
        return this._creator;
    }
}