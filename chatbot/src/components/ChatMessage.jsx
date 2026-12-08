import RobotPng from '../robot.png'
import UserPng from '../user.png'
import './App.css'

export function ChatMessage({ message, sender }) {
    return (
      <div className={sender === 'user' ? 'chat-message-user' : 'chat-message-bot'}>
        {sender === 'robot' && (
          <img src={RobotPng} className="chat-message-profile" />
        )}
        <div className="chat-message-text">
          {message}
        </div>
        {sender === 'user' && (
          <img src={UserPng} className="chat-message-profile"/>
        )}
      </div>
    );
}