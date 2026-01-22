import React, {userState, useState, useEffect} from "react";
import "./TalkRoomList.css"
import { useDispatch, useSelector, shallowEqual } from 'react-redux'
import { updateIsPreviewOpen, selectRoomById } from '../../redux/roomListSlice';

export default function TalkRoomListItem(props){
    // const [isPreviewOpen, setPreviewOpen] = useState(props.roomInfo.isPreviewOpen);
    const roomInfo = useSelector(state=>selectRoomById(state, props.roomId));
    const dispatch = useDispatch();

    // useEffect(() => {
    //     setPreviewOpen(props.roomInfo.isPreviewOpen);  // user.name이 변경되면 name도 변경
    // }, [props.roomInfo.isPreviewOpen]);

    function handlePreviewOpen(){
        dispatch(updateIsPreviewOpen(
            {roomId:roomInfo.roomId, isPreviewOpen:!roomInfo.isPreviewOpen}));
    }

    console.log('TalkRoomListItem', roomInfo);
    return (
        <div className="chat-room-list-item">
            <div className="head">
                <img className="room-img" src="https://naverpa-phinf.pstatic.net/MjAyNTA5MTJfMTI2/MDAxNzU3NjQyNjYwMjcy.MsfJHymr3w_1XJ7yn3_tLjYsdqI9_mxrWtVnYxW-t6wg.BuLre8FqMtjnpVCH3RwbYpor6gWVKuZwiCQiZkawO4Eg.PNG/%EB%84%A4%EC%9D%B4%EB%B2%84GFA-%ED%94%BC%EC%97%90%EB%B8%8C-001_17576426602533123539782228323474.png"/>
                <div className="room-info">
                    <div className="name">홍길동 사원123123123123123  11</div>
                    <div className="info">참여인원: 24명</div>
                </div>
                <div className="room-icon">
                    <span className="badge">99+</span>
                    <span className="badge">99+</span>
                </div>
            </div>
            { roomInfo.isPreviewOpen ? (
                <div style={{paddingBottom:"10px"}}>
                    <div className="talk">
                        <div className="receive">
                            <img style={{width:"24px", height:"24px"}} src={'./free-icon-speech-bubble-7612572.png'}/>
                        </div>
                        <div className="message">
                            <div className="content">안녕하세요 책임님!</div>
                            <div className="date">이순신 장군 | 2026/01/20 13:13</div>
                        </div>
                        <div className="sent"></div>
                    </div>
                    <div className="talk">
                        <div className="receive">
                            <img style={{width:"24px", height:"24px"}} src={'./free-icon-speech-bubble-7612572.png'} />
                        </div>
                        <div className="message">
                            <div className="content">길동아 공부해라~~ windows 정품 인증ㄴㅇㄹㅇ러ㄴㅇㄹ</div>
                            <div className="date">이순신 장군 | 2026/01/20 13:13</div>
                        </div>
                        <div className="sent"></div>
                    </div>
                    <div className="talk">
                        <div className="receive">
                        </div>
                        <div className="message send">
                            <div className="content">니가 니아</div>
                            <div className="date">2026/01/20 13:13</div>
                        </div>
                        <div className="sent">
                            <img style={{width:"24px", height:"24px"}} src={'./free-icon-speech-bubble-7612572.png'}/>
                        </div>
                    </div>
                </div>
            ) : (
                <div style={{paddingBottom:"10px"}}>
                    <div className="talk">
                        <div className="receive">
                        </div>
                        <div className="message send">
                            <div className="content">니가 니아</div>
                            <div className="date">2026/01/20 13:13</div>
                        </div>
                        <div className="sent">
                            <img style={{width:"24px", height:"24px"}} src={'./free-icon-speech-bubble-7612572.png'}/>
                        </div>
                    </div>
                </div>
            )}
            <button className="more" onClick={handlePreviewOpen}>{roomInfo.isPreviewOpen ? "▲" : "▼"}</button>
        </div>
    );
}