export function AlertButton({ message, children }) {
	const handleClick = () => {
		alert(message);
	};

	return <button onClick={handleClick}>{children}</button>;
}

export function Toolbar() {
	return (
		<div>
			<AlertButton message="Playing your next track">Play</AlertButton>
			<AlertButton message="Uploading your file">Upload</AlertButton>
			<AlertButton message="Saving your draft">Save</AlertButton>
		</div>
	);
}

export default function App() {
	return (
		<main>
			<h1>Alert Button Toolbar</h1>
			<Toolbar />
		</main>
	);
}
