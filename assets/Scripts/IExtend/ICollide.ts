const {ccclass, property} = cc._decorator;

export interface ICollide
{
    _onCollide(other);
    _onExitCollide(other);
    _onStayCollide(other);
}
