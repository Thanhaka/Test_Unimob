

import SmartStorage from "./SmartStorage";
import { TAHelper } from "./TAHelper";

const {ccclass, property, executeInEditMode} = cc._decorator;

@ccclass
@executeInEditMode
export default class HOOKER extends cc.Component {

    @property({readonly: true, type: [TAHelper]})
    x: TAHelper[] = []

    protected update(dt: number): void {
        if(CC_EDITOR)
        {
            this.x = SmartStorage.get_instance()!._creator!.get("EXT");
        }
    }
}
