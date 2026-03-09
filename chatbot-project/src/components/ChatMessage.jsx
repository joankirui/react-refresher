import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';
import dayjs from 'dayjs';

function ChatMessage({ message, sender,time }) {
  // const message = props.message;
  // const sender = props.sender;
  // const { message, sender } = props;

  /*if (sender === "robot") {
          return (
            <div>
              <img src="robot.png" width="50" />
              {message}
            </div>
          );
        } */

  return (
    <div
      className={
        sender === "robot" ? "chat-message-robot" : "chat-message-user"
      }
    >
      {sender === "robot" && (
        <img src={RobotProfileImage} className="chat-message-profile" />
      )}
      <div className="chat-message-text">{message}
        {time && 
        <div className='chat-message-time'>
          {dayjs(time).format('h:mma')}
        </div>
        }
      </div>
      {sender === "user" && (
        <img src={UserProfileImage} className="chat-message-profile" />
      )}
    </div>
  );
}
export default ChatMessage;

