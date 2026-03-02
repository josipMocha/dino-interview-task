export default function Step2() {
	return (
		<main>
			<h1>Step 2: Device Type enum 📋</h1>
			<p>
				Create an enum, without using <code>enum</code> Typescript keyword, name it{' '}
				<code>DEVICE_TYPE</code> and make it have 2 possible values
			</p>
			<ul>
				<li>
					<code>mobile</code>
				</li>
				<li>
					<code>desktop</code>
				</li>
			</ul>

			<h2>Step 2.1: Using the enum</h2>

			<p>Using a created enum object, type the following function</p>

			<pre>
				function isMobile(state: any) &#123;
				<br />
				&nbsp;return state === &apos;mobile&apos;;
				<br />
				&#125;
			</pre>
		</main>
	);
}
