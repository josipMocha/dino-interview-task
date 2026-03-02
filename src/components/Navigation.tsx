import Link from 'next/link';

export function Navigation() {
	return (
		<nav className="bg-gray-100">
			<ul>
				<li>
					<Link href={'/'}>Home</Link>
				</li>
				<li>
					<Link href={'/step-1'}>Step 1</Link>
				</li>
				<li>
					<Link href={'/step-2'}>Step 2</Link>
				</li>
				<li>
					<Link href={'/step-3'}>Step 3</Link>
				</li>
				<li>
					<Link href={'/step-4'}>Step 4</Link>
				</li>
			</ul>
		</nav>
	);
}
