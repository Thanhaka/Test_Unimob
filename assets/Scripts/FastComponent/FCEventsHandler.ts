import { ExpertEventHandler } from "../Component/ExpertEventHandler";
import { FastComponent } from "../Component/FastComponent";
import { EventHandlerHelper } from "../EndGame/Core/EndGameChecker";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Event/Handler')
export default class FCEventsHandler extends FastComponent
{
    protected mechanic() 
    {
        for(const ret of this.events)
        {
            ret.execute();
        }
    }
    preException(): void {
    }
    
    @property(
        {
            type: [ExpertEventHandler]
        }
    )
    events: ExpertEventHandler[] = []
}
