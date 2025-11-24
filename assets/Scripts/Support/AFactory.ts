import { supporter } from "./Support";

export abstract class AFactory 
{
    protected _s_log: string;

    constructor() 
    {
        this._s_log = "[" + this.constructor.name + "] Log: "; 
        this._init();
    }

    public abstract create(id: string);

    protected abstract _init();

    protected _assert(cond: boolean, message: string)
    {
        if(!cond) 
        {
            
            return false;
        }
        return true;
    }

    protected _log(...args: any[])
    {
        supporter.log(this._s_log, ...args);
    }

    protected _error(...args: any[])
    {
        supporter.error(this._s_log, ...args);
    }
}
