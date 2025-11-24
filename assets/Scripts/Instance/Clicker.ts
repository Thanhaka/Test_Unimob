const {ccclass, property} = cc._decorator;

@ccclass('ArrEvents')
export class ArrEvents
{
    @property([cc.Component.EventHandler])
    vents: cc.Component.EventHandler[] = []
}

@ccclass
export default class Clicker extends cc.Component 
{
    index: number = 0;

    @property([ArrEvents])
    events: ArrEvents[] = [];

    execute()
    {
        const ret = this.events[this.index]
        if(ret)
        {
            console.log(ret);
            for(const t of ret.vents)
            {
                t.emit([]);
            }
            this.index ++;
        }
    }
}
