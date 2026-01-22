import {createEntityAdapter, createSlice} from '@reduxjs/toolkit';

const entityAdpater = createEntityAdapter({
    selectId: (room) => room.roomId,
});

const initialState = entityAdpater.getInitialState({
    // 추가 필드 정의
});

const roomListSlice = createSlice({
    name: 'roomList',
    initialState,
    reducers:{
        addAll(state, action){
            entityAdpater.setAll(state, action.payload)
        },
        updateIsPreviewOpen(state, action){
            const {roomId, isPreviewOpen} = action.payload;
            entityAdpater.updateOne(state, {
                id: roomId,
                changes: { isPreviewOpen }
            });
        }
    }
});

export const { 
    addAll, 
    updateIsPreviewOpen
} = roomListSlice.actions;
export default roomListSlice.reducer;

// state.roomList > roomListSlice.name
export const {
    selectAll: selectAllRooms,
    selectById: selectRoomById, // entityAdpater > selectId
    selectIds: selectRoomIds
} = entityAdpater.getSelectors((state) => state.roomList);
