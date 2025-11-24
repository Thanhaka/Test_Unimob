import {supporter} from "./Support";
import OEHRegister from "../ObjectEventHandler/Core/OEHFactory";
import { GFactoryManager } from "./GFactory";

const {ccclass} = cc._decorator;

/** //////////////////////////////////////////////////////////////////////////////////////////
 *  CLASS DECORATOR
 */


export function oeh_reg(id: string) : ClassDecorator
{
    return function (target: any)
    {
        //new OEHRegister(id, target);
    }
}

export function gfm_reg() : ClassDecorator
{
    return function (target: any)
    {
        GFactoryManager.getInstance().register<typeof target>(target.name);
    }
}

export function e_gfm_reg(abstract_parent: string) : ClassDecorator
{
    return function (target: any)
    {
        GFactoryManager.getInstance().getCreator(abstract_parent).register(target.name, target);
    }
}

/** //////////////////////////////////////////////////////////////////////////////////////////
 *  METHOD DECORATOR
 */

export function readonly(target: any, key: string, descriptor: PropertyDescriptor)
{
    descriptor.writable = false;
    return descriptor;
}

export function forceOverride(target: any, key: string, descriptor: PropertyDescriptor)
{
    descriptor.value = function ()
    {
        supporter.error(`The "${key}" method must be overridden!!`);
        debugger;
    }

    return descriptor;
}

export function forceCallSuper(target: any, key: string, descriptor: PropertyDescriptor)
{

    //if(!isAbstract)
    //{
        descriptor.value = function ()
        {
            if(!this.constructor.prototype.hasOwnProperty(key))
            {
                supporter.error(`The "${key}" must call the super.${key}().`)
            }
            return descriptor.value.apply(this, arguments);
        }
    //}
    return descriptor;
}

/**
 *
 */
