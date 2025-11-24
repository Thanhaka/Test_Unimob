import {FastComponent} from "../../Component/FastComponent";
import OEHComponent from "./OEHComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class OEHCastEvent extends FastComponent
{
    @property( {type: OEHComponent} )
    target: OEHComponent = null;

    protected mechanic()
    {
    }

    preException(): void {
    }
}
