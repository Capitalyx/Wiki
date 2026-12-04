<script setup lang="ts">
// Carte interactive (Leaflet, CRS.Simple) : fond de carte GTA V (vue satellite) et points d'intérêt.
// Leaflet n'est chargé que dans le navigateur (onMounted).
//
// Marqueurs : { point: '<clé de data/mapPoints.ts>', label } ou { x, y, label } en pourcentage de l'image
// (/assets/img/map/satellite.webp), 0/0 en haut à gauche. Ajouter ?mapDebug=1 à l'URL puis cliquer sur la
// carte affiche le x/y à coller dans mapPoints.ts.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { withBase } from 'vitepress';
import { mapPoints, type MapCoord } from '../data/mapPoints';
import 'leaflet/dist/leaflet.css';

interface MarkerInput {
	point?: keyof typeof mapPoints | string;
	x?: number;
	y?: number;
	label: string;
}

const props = withDefaults(
	defineProps<{
		markers: MarkerInput[];
		height?: string;
		/** Zoom additionnel par rapport au zoom « carte entière », avec un seul marqueur */
		zoom?: number | string;
	}>(),
	{ height: '360px', zoom: 3 },
);

const el = ref<HTMLElement | null>(null);
let map: import('leaflet').Map | null = null;

function resolve(m: MarkerInput): (MapCoord & { label: string }) | null {
	const coord = m.point ? (mapPoints as Record<string, MapCoord>)[m.point] : m.x != null && m.y != null ? { x: m.x, y: m.y } : undefined;
	if (!coord) {
		console.warn(`[InteractiveMap] point inconnu : ${m.point}`);
		return null;
	}
	return { ...coord, label: m.label };
}

onMounted(async () => {
	const L = (await import('leaflet')).default;
	const markers = props.markers.map(resolve).filter((m): m is MapCoord & { label: string } => m !== null);
	if (!el.value || markers.length === 0) return;

	const pinIcon = L.divIcon({
		className: '',
		html: `<svg class="cpx-map-pin" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
			<path d="M12 0C7.03 0 3 4.03 3 9c0 6.75 9 15 9 15s9-8.25 9-15c0-4.97-4.03-9-9-9z" fill="#e48e29" stroke="#733a18" stroke-width="1"/>
			<circle cx="12" cy="9" r="3.5" fill="#1a1c23"/>
		</svg>`,
		iconSize: [38, 38],
		iconAnchor: [19, 38],
		popupAnchor: [0, -34],
	});

	map = L.map(el.value, { crs: L.CRS.Simple, zoomSnap: 0.25, attributionControl: false, scrollWheelZoom: false, maxBoundsViscosity: 1 });
	const bounds = L.latLngBounds([-100, 0], [0, 100]);
	L.imageOverlay(withBase('/assets/img/map/satellite.webp'), bounds).addTo(map);

	const fitZoom = map.getBoundsZoom(bounds, false);
	map.setMinZoom(fitZoom);
	map.setMaxZoom(fitZoom + 6);
	map.setMaxBounds(bounds.pad(0.15));

	for (const m of markers) L.marker([-m.y, m.x], { icon: pinIcon }).addTo(map).bindPopup(m.label);

	if (markers.length === 1) {
		map.setView([-markers[0].y, markers[0].x], Math.min(fitZoom + Number(props.zoom), fitZoom + 6));
	} else {
		map.fitBounds(L.latLngBounds(markers.map((m) => [-m.y, m.x] as [number, number])), { padding: [40, 40] });
	}

	if (new URLSearchParams(location.search).has('mapDebug')) {
		map.on('click', (e) => {
			const snippet = `{ x: ${Math.round(e.latlng.lng * 10) / 10}, y: ${Math.round(-e.latlng.lat * 10) / 10} }`;
			L.popup().setLatLng(e.latlng).setContent(snippet).openOn(map!);
			console.log('[mapDebug]', snippet);
		});
	}
});

onBeforeUnmount(() => {
	map?.remove();
	map = null;
});
</script>

<template>
	<div ref="el" class="cpx-map" :style="{ height }" />
</template>
