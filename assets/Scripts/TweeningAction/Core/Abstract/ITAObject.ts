import { supporter } from "../../../Support/Support";

export abstract class ITAObject
{
    name: string = "";

    abstract _descripton: string;

    constructor()
    {
        this.name = cc.js.getClassName(this);
    }

    log(...msg: any[])
    {
        if(CC_EDITOR) Editor.log("[" + this.name + "] Log: ", msg);
        else supporter.log("[" + this.name + "] Log: ", msg);
    }
}