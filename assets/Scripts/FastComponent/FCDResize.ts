import executeInEditMode = cc._decorator.executeInEditMode;
import {ExpertComponent} from "../Component/ExpertComponent";
import {game_constant} from "../Config/GameConstant";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@executeInEditMode()
@menu('Fast Component/Editor/Resize To Canvas')
export default class FCResizeToCanvas extends ExpertComponent
{
    _log: string = "[FCResizeToCanvas] Log: ";

    antiDuplicate = true;

    @property(
        {

        }
    )
    scaleX: number = 1;

    @property(
        {

        }
    )
    scaleY: number = 1;

    @property(
        {
            displayName: "DONE"
        }
    )
    done: boolean = false;

    protected update(dt: number)
    {
        if(CC_EDITOR)
        {
            this.node.setContentSize(game_constant.getVisibleSize(this.scaleX, this.scaleY));
            if(this.done)
            {
                this.node.removeComponent(FCResizeToCanvas)
            }
        }
    }

    preException(): void {
    }
}
