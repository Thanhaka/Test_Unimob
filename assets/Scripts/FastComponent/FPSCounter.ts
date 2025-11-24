
const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Common/FPS Counter')
export default class FPSCounter extends cc.Component 
{
    @property(
        {
            type: cc.Label,
        }
    )
    label: cc.Label = null; 

    protected update(dt: number): void {
        this.label.string = (Math.round(1/dt)).toString();
    }
}
