
import React from 'react';
import { Message as MessageType, Role } from '../types';

interface MessageProps {
  message: MessageType;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;

  const wrapperClasses = isUser ? 'flex justify-end' : 'flex justify-start';
  const bubbleClasses = isUser
    ? 'bg-blue-600 text-white rounded-br-none'
    : 'bg-gray-200 text-gray-800 rounded-bl-none';
  const avatarClasses = isUser
    ? 'bg-blue-600 ml-3'
    : 'bg-gray-600 mr-3';

  const avatarContent = isUser ? 'You' : 'AI';

  return (
    <div className={`w-full flex items-end ${wrapperClasses}`}>
        {!isUser && (
            <div className={`flex items-center justify-center h-8 w-8 rounded-full ${avatarClasses} text-white font-bold flex-shrink-0`}>
                {avatarContent}
            </div>
        )}
        <div
            className={`px-4 py-3 rounded-2xl max-w-lg shadow-md break-words ${bubbleClasses}`}
            style={{ whiteSpace: 'pre-wrap' }}
        >
            {message.text}
        </div>
        {isUser && (
            <div className={`flex items-center justify-center h-8 w-8 rounded-full ${avatarClasses} text-white font-bold flex-shrink-0`}>
                {avatarContent}
            </div>
        )}
    </div>
  );
};

export default Message;
