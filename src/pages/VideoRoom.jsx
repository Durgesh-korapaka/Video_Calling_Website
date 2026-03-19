import {ZegoUIKitPrebuilt} from '@zegocloud/zego-uikit-prebuilt';
import React from 'react'
import { useParams } from 'react-router-dom';

function VideoRoom() {
    let {roomId}=useParams()
    const myMeeting = async (element)=>{
      const appID = 1210265481;
      const serverSecret = "be65ce5dd92a13e7f1cba1977d371ed7";
      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(appID,serverSecret,roomId,Date.now().toString(),"Durgesh");

      const zp = ZegoUIKitPrebuilt.create(kitToken);
      zp.joinRoom({
        container: element,
        sharedLinks: [
          {
            name: 'copy link',
            url:`https://video-calling-website-theta.vercel.app/room/${roomId}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall, 
        },

      })


    }

  return (
    <div>
       <div ref={myMeeting}/>
    </div>
  )
}

export default VideoRoom
