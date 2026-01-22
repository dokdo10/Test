import React from "react";
import "./ServiceMain.css"
import TalkMain from "./talk/TalkMain"

export default function ServiceMain(props){
    return(
        <div className="service-container">
            <div className="service-head"></div>
            <div className="service-main"><TalkMain /></div>
        </div>
    );
}