import { CollisionComponent } from "../Component/CollisionComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class SpringAction extends CollisionComponent
{

    collide_action(other: cc.Collider) 
    {

    }

    preException(): void 
    {

    }
}
