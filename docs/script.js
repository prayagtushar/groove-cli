document.addEventListener('DOMContentLoaded', () => {
	// Copy button logic
	const copyBtn = document.getElementById('copyBtn');
	if (copyBtn) {
		copyBtn.addEventListener('click', () => {
			const command = 'pip install hey-spotify-cli';
			navigator.clipboard.writeText(command).then(() => {
				copyBtn.classList.add('copied');
				setTimeout(() => {
					copyBtn.classList.remove('copied');
				}, 2000);
			});
		});
	}

	// Terminal animation sequence
	const terminalBody = document.getElementById('terminal-body');
	const lines = terminalBody.querySelectorAll('.line');

	// Hide all lines initially except the first one
	lines.forEach((line, index) => {
		if (index > 0) {
			line.style.opacity = '0';
			line.style.transform = 'translateY(10px)';
			line.style.transition = 'all 0.4s ease-out';
		}
	});

	// Animate lines in sequence
	let delay = 800;
	lines.forEach((line, index) => {
		if (index > 0) {
			setTimeout(() => {
				line.style.opacity = '1';
				line.style.transform = 'translateY(0)';

				// If it's the spotify card, add a little extra pop
				if (line.classList.contains('t-spotify-card')) {
					line.style.animation =
						'cardPop 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
				}
			}, delay);

			// Adjust delays for a natural typing/processing feel
			if (index === 3)
				delay += 1500; // Wait while "listening"
			else if (index === 4)
				delay += 1200; // Wait after user command
			else delay += 600;
		}
	});
});

// Add keyframe animation for the card pop
const style = document.createElement('style');
style.textContent = `
    @keyframes cardPop {
        0% { transform: scale(0.95); opacity: 0; }
        100% { transform: scale(1); opacity: 1; }
    }
`;
document.head.appendChild(style);
