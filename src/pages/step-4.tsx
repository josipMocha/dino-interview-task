import { ChatMessages } from '@/components/ChatMessages';

export default function Step4() {
	return (
		<main>
			<h1>Step 4: List WebSocket messages 💬</h1>
			<p>
				You can find <code>ChatMessages</code> component in this repo. Implement autoscroling
				functionality for the component. The component should auto scroll to the bottom when new
				message is added to the list only if the user is already at the bottom of the list.
				Otherwise the scroll should not change. This implementation mimics the behavior of most chat
				applications.
			</p>
			<ChatMessages />
		</main>
	);
}
