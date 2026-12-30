// STRING FORMAT IS
// INTENT MESSAGE 

export const c_s_PlayerInput = "INPUT";
export const c_s_Snapshot    = "SNAPSHOT";
export const c_s_ListLobby   = "LISTROOMS";
//export const c_s_PlayerInput = "INPUT";

export const c_n_PlayerInputIntentCode = 0;
export const c_n_SnapShotIntentCode    = 1;

// HERE WE ARE INDEXING AFTER HAVING PARSE THE INTENT OUT OF THE STRING

//INPUT INTENTION STRING INDEXES
// STRING FORMAT IS
// INPUT LastSeq Throttle Steer
export const c_n_PlayerSeqIndex      : number = 0;
export const c_n_PlayerThrottleIndex : number = 1;
export const c_n_PlayerSteerIndex    : number = 2;

//SERVER SNAPSHOT INTENTION STRING INDEXES
// STRING FORMAT IS
// SNAPSHOT num_pLayers PlayerID parsed_Car_State Keep going for all Players
// num_pLayers PlayerID parsed_Car_State PlayerID parsed_Car_State 
export const c_n_PlayerCountIndex       : number = 0;
export const c_n_PlayerIdIndex          : number = 1;
export const c_n_PlayerCarStateIndex    : number = 2;


//SERVER LISTROOMS INTENTION STRING INDEXES
// STRING FORMAT IS
// LISTROOMS roomId PlayerCount .... Keep going for all Rooms
