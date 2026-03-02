import { Navigation } from '@/components/Navigation';
import { AppProps } from 'next/app';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
	return (
		<>
			<Navigation />
			<Component {...pageProps} />
		</>
	);
}
