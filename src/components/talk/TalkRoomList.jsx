import React from "react";
import { useSelector } from 'react-redux';
import TalkRoomListItem from "./TalkRoomListItem";
import "./TalkRoomList.css"
import { nanoid } from "nanoid";
import { selectRoomIds } from '../../redux/roomListSlice';

export default function TalkRoomList(props){
    const roomIds = useSelector(selectRoomIds);
    console.log('TalkRoomList', roomIds);
    return (
        <div className="chat-room-list">
            {roomIds.map(roomId=>(
                <TalkRoomListItem key={nanoid} roomId={roomId}/>
            ))}
        </div>
    );
}