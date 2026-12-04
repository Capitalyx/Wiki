// Repli seulement : la liste des véhicules de métier vient de wiki-data/vehicles.json (table `concess`
// du jeu) et la compétence qui débloque un véhicule de skilltrees.json. Ce fichier, recopié à la main,
// n'est lu que si vehicles.json manque au build (voir getJobVehicles dans composables/useWiki.ts).
// Le bonus de paie n'est jamais écrit ici : il vient de la config du métier (wiki-data).

export interface JobVehicle {
	model: string;
	label: string;
	level: number;
	price: number;
	skill?: string;
}

export const jobVehicles: Record<string, JobVehicle[]> = {
	bus: [
		{ model: 'tourbus', label: 'Tour Bus', level: 0, price: 15000 },
		{ model: 'rentalbus', label: 'Rental Shuttle Bus', level: 15, price: 40000 },
		{ model: 'bus', label: 'Bus', level: 30, price: 105000 },
		{ model: 'coach', label: 'Dashound', level: 45, price: 230000 },
	],
	carrier: [
		{ model: 'rumpo', label: 'Rumpo', level: 0, price: 12000 },
		{ model: 'speedo', label: 'Speedo', level: 15, price: 60000 },
		{ model: 'pounder', label: 'Pounder', level: 30, price: 155000 },
		{ model: 'mule', label: 'Mule', level: 45, price: 290000 },
	],
	ems: [
		{ model: 'ambulance', label: 'Ambulance', level: 0, price: 12000 },
		{ model: 'ambulance2', label: 'Ambulance (nouvelle génération)', level: 15, price: 25000, skill: 'C2' },
		{ model: 'emscomet', label: 'Comet EMS', level: 30, price: 60000, skill: 'C3' },
		{ model: 'emsstalker', label: 'Stalker EMS', level: 30, price: 60000, skill: 'C3' },
	],
	helicopter: [
		{ model: 'frogger', label: 'Frogger', level: 0, price: 40000 },
		{ model: 'maverick', label: 'Maverick', level: 15, price: 60000 },
		{ model: 'supervolito', label: 'SuperVolito', level: 30, price: 155000 },
		{ model: 'swift2', label: 'Swift Deluxe', level: 45, price: 260000 },
		{ model: 'volatus', label: 'Volatus', level: 60, price: 390000 },
	],
	mechanic: [
		{ model: 'towtruck', label: 'Towtruck', level: 0, price: 12000 },
		{ model: 'towtruck2', label: 'Towtruck (petite)', level: 20, price: 110000 },
	],
	miner: [
		{ model: 'tiptruck', label: 'Tipper (benne)', level: 0, price: 12000 },
		{ model: 'tiptruck2', label: 'Tipper (benne lourde)', level: 20, price: 118000 },
		{ model: 'rubble', label: 'Rubble', level: 45, price: 372000 },
	],
	police: [
		{ model: 'police', label: 'Police Cruiser (Stanier)', level: 0, price: 12000 },
		{ model: 'police2', label: 'Police Interceptor (Buffalo)', level: 15, price: 25000, skill: 'C2' },
		{ model: 'police3', label: 'Police Cruiser (Interceptor)', level: 30, price: 45000, skill: 'C3' },
		{ model: 'police4', label: 'Véhicule banalisé', level: 30, price: 45000, skill: 'C3' },
		{ model: 'fbi2', label: 'SUV fédéral', level: 50, price: 80000, skill: 'C4' },
	],
	taxi: [
		{ model: 'taxi', label: 'Taxi', level: 0, price: 10000 },
		{ model: 'dccdilettante', label: 'Dilettante', level: 20, price: 45000 },
		{ model: 'dcccabby', label: 'Cabby', level: 45, price: 160000 },
		{ model: 'dccasterope', label: 'Asterope', level: 60, price: 310000 },
	],
	trucker: [
		{ model: 'hauler', label: 'Hauler', level: 0, price: 12000 },
		{ model: 'packer', label: 'Packer', level: 15, price: 82000 },
		{ model: 'phantom', label: 'Phantom', level: 35, price: 214000 },
		{ model: 'phantom3', label: 'Phantom Custom', level: 60, price: 446000 },
	],
	wastemanager: [
		{ model: 'trash', label: 'Trashmaster', level: 0, price: 12000 },
		{ model: 'trash2', label: 'Trashmaster (compact)', level: 25, price: 120000 },
	],
};
