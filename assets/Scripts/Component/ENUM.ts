import exp = require("constants");

export enum ByTo
{
    By,
    To,
}

export enum VDir
{
    NONE,
    UP,
    DOWN
}

export enum HDir
{
    NONE,
    LEFT,
    RIGHT 
}

export enum SmartAudioType
{
    SFX,
    MUSIC
}

export enum ColliderType
{
    GROUP,
    NODE,
    BOTH
}

export enum EOViewMode
{
    OFF,
    CONTENTS,
    LIST,
    BOTH,
}

export enum Status
{
    OFF,
    ON
}

export enum BlinkType
{
    INSTANCE,
    SMOOTH
}

export enum CleanType
{
    NONE,
    COMPONENT,
    NODE
}

export enum ActionType
{
    NORMAL,
    QUERRING,
    SINGLETON
}

export enum CoordinateType
{
    THIS,
    PARENT,
    WORLD
}

export enum ControllerType
{
    NORMAL,
    QUERRING
}

export enum StartUp
{
    NO_START_UP,
    ON_LOAD_STATE,
    START_STATE,
    ON_ENABLE_STATE,
    ON_LOAD_ENABLE,
    ON_START_ENABLE
}
