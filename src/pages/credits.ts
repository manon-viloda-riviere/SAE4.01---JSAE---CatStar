// must match with credits.html div

type DevInfos = {
	prenom: string;
	nom: string;
	groupe: string;
	surnom: string;
	jeuVideoPrefere: string;
	pourcentageNote: number;
};
const devs: DevInfos[] = [
	{
		prenom: 'Ilies',
		nom: 'Harkou',
		groupe: 'I',
		surnom: 'Big I',
		jeuVideoPrefere: 'Valorant',
		pourcentageNote: 1 / 3,
	},
	{
		prenom: 'Meï-li',
		nom: 'Ung',
		groupe: 'I',
		surnom: 'le Ronflex',
		jeuVideoPrefere: 'The Legend of Zelda: Breath of the Wild',
		pourcentageNote: 1 / 3,
	},
	{
		prenom: 'Manon',
		nom: 'Viloda--Rivière',
		groupe: 'I',
		surnom: 'maheviri',
		jeuVideoPrefere: 'Animal Crossing',
		pourcentageNote: 1 / 3,
	},
];

export function renderDevs() {
	const devsContainer = document.querySelector('.dev-list');
	if (!devsContainer) return;
	devsContainer.innerHTML = '';
	devs.forEach(dev => {
		const devElement = document.createElement('div');
		devElement.innerHTML = `
			<h2 class="text-xl font-bold">${dev.prenom}</h2>
			<ul class="ml-5">
				<li>Prénom: ${dev.prenom}</li>
				<li>Nom: ${dev.nom}</li>
				<li>Groupe: ${dev.groupe}</li>
				<li>Surnom: ${dev.surnom}</li>
				<li>Jeu vidéo préféré: ${dev.jeuVideoPrefere}</li>
				<li>Pourcentage de la note du groupe: ${dev.pourcentageNote}%</li>
			</ul>
		`;
		devsContainer.appendChild(devElement);
	});
}
document.addEventListener('DOMContentLoaded', () => {
	renderDevs();
});
