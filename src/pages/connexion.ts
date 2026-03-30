import { router } from "../router";

export function saveInfos() {
	const form = document.querySelector('.connexionForm');

	if (form) {
		form.addEventListener('submit', event => {
			event.preventDefault();

			const loginInput = document.querySelector(
				'input[name="login"]'
			) as HTMLInputElement;
			const loginValue = loginInput.value.trim() || 'Joueur Inconnu';

			const modeInput = document.querySelector(
				'input[name="mode"]:checked'
			) as HTMLInputElement;
			const modeValue = modeInput.value;

			localStorage.setItem('playerName', loginValue);
			localStorage.setItem('controlMode', modeValue);

			console.log(`Connecté. Pseudo: ${loginValue}, Contrôles: ${modeValue}`);
            router.navigate('/');
		});

	}
	return null;
}
