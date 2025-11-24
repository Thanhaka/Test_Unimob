import { EditMode } from "../TweeningAction/Core/Editor/TAEditorMode";

const {ccclass, property, executeInEditMode} = cc._decorator;


@ccclass
@executeInEditMode
export default class AutoInactive extends cc.Component {

    @property(Boolean)
    isActive: Boolean = false;

    protected onLoad(): void {
        if(CC_EDITOR){
            if (this.isActive) this.node.active = false; else this.node.active = true;
        } else{
            this.isActive = false;
        }
    }

    protected update(dt: number): void {
        if(CC_EDITOR){
            if (this.isActive) 
                this.node.active = false; 
            else {
                //Editor.log("aaaa");
                this.node.active = true;
            }
        } else {
            this.isActive = false;
        }
    }
}
