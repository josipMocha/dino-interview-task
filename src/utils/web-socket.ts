import { io } from 'socket.io-client';

const backendPublicWs = 'https://staging.moonspin.us/public';
const backendWsPath = '/backend-api/socket.io';

export const webSocket = io(backendPublicWs, {
	path: backendWsPath,
	autoConnect: false,
	forceNew: true,
	transports: ['websocket'],
});
