import { getRandomChatMessage } from '@/utils/get-random-chat-message';
import { useEffect, useState, PropsWithChildren } from 'react';

const useMessages = () => {
	const [messages, setMessages] = useState<string[]>([]);

	useEffect(() => {
		const interval = setInterval(
			() => setMessages((messages) => [...messages, getRandomChatMessage()]),
			1500
		);

		return () => clearInterval(interval);
	}, [setMessages]);

	return messages;
};

export function ChatMessage({ children }: PropsWithChildren) {
	return <li>{children}</li>;
}

export function ChatMessages() {
	const messages = useMessages();

	return (
		<ul className="flex flex-col h-64 max-w-xl overflow-scroll border-black border-solid m-0">
			{messages.map((message, index) => (
				<ChatMessage key={`${index}{message}`}>{message}</ChatMessage>
			))}
		</ul>
	);
}
