import React, { useState, useEffect } from 'react';
import TalkRoomList from "./TalkRoomList";
import { nanoid } from "nanoid";
import { useSelector } from 'react-redux';
import "./TalkMain.css"

import { useDispatch } from 'react-redux';
import { addAll } from '../../redux/roomListSlice';

export default function TalkMain(props){
    const dispatch = useDispatch();
    
    function test(){
        console.log('test');
        setTimeout(()=>{
            dispatch(addAll([
                {id:nanoid(), roomId:1, isPreviewOpen:true}, 
                {id:nanoid(), roomId:2, isPreviewOpen:false},
                {id:nanoid(), roomId:3, isPreviewOpen:false},
                {id:nanoid(), roomId:4, isPreviewOpen:false},
                {id:nanoid(), roomId:5, isPreviewOpen:false},
                {id:nanoid(), roomId:6, isPreviewOpen:false},
                {id:nanoid(), roomId:7, isPreviewOpen:false},
                {id:nanoid(), roomId:8, isPreviewOpen:false},
                {id:nanoid(), roomId:9, isPreviewOpen:false},
                {id:nanoid(), roomId:10, isPreviewOpen:false},
                {id:nanoid(), roomId:11, isPreviewOpen:false},
                {id:nanoid(), roomId:12, isPreviewOpen:false},
                {id:nanoid(), roomId:13, isPreviewOpen:false},
                {id:nanoid(), roomId:14, isPreviewOpen:false},
                {id:nanoid(), roomId:15, isPreviewOpen:false}
            ]));
        }, 1000);
    }

    useEffect(() => {
      test();
    },[]);

    return (
        <div className="talk-main-container">
            <div className="talk-room-list">
                <TalkRoomList />
            </div>
            <div className="talk-conversation">
                
            </div>
        </div>
    );
}