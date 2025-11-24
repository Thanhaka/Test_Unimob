import {ExpertComponent} from "../Component/ExpertComponent";
import {game_constant} from "../Config/GameConstant";
import Port from "../Playable/Port";
import { TouchManager } from "../Touch/TouchManager";

const {ccclass, property, executeInEditMode} = cc._decorator;

@ccclass
@executeInEditMode()
export default class LevelRoot extends ExpertComponent
{
    @property(
        {
            tooltip: "Check me to test this level."
        }
    )
    test_this: boolean = false;

    preException(): void
    {
    }

    protected onLoad() {
        super.onLoad();
        if(!CC_EDITOR)
        {
            this.node.x = 0;
            this.node.y = 0;
            this.self_test();
        }
        if(!!TouchManager.instance)
        TouchManager.instance.reset();
    }
    protected update(dt: number) {
        if(CC_EDITOR)
        {
            let size = game_constant.halfVisibleSize();
            this.node.setPosition(size.width, size.height)
        }
        else
        {
            this.node.x = 0;
            this.node.y = 0;
        }
    }

    self_test()
    {
        if(this.test_this)
        {

        }
    }
}
