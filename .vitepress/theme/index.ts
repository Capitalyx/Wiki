// Thème Capitalyx : thème par défaut de VitePress + design system (@capitalyx/design-system, Tailwind 3)
// + composants utilisables directement dans le Markdown des pages.
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Layout from './Layout.vue';
import Aside from './components/Aside.vue';
import Card from './components/Card.vue';
import CardGrid from './components/CardGrid.vue';
import Carousel from './components/Carousel.vue';
import GasStationTables from './components/GasStationTables.vue';
import BakeryTables from './components/BakeryTables.vue';
import InteractiveMap from './components/InteractiveMap.vue';
import JobCard from './components/JobCard.vue';
import JobIcon from './components/JobIcon.vue';
import JobPaySummary from './components/JobPaySummary.vue';
import JobPricingTable from './components/JobPricingTable.vue';
import JobValue from './components/JobValue.vue';
import JobVehicles from './components/JobVehicles.vue';
import LinkCard from './components/LinkCard.vue';
import SkillTreeTable from './components/SkillTreeTable.vue';
import Steps from './components/Steps.vue';
import TruckerRecipes from './components/TruckerRecipes.vue';
import './style/main.css';
import './style/shell.css';

export default {
	extends: DefaultTheme,
	Layout,
	enhanceApp({ app }) {
		const components = {
			Aside,
			Card,
			CardGrid,
			Carousel,
			GasStationTables,
			BakeryTables,
			InteractiveMap,
			JobCard,
			JobIcon,
			JobPaySummary,
			JobPricingTable,
			JobValue,
			JobVehicles,
			LinkCard,
			SkillTreeTable,
			Steps,
			TruckerRecipes,
		};
		for (const [name, component] of Object.entries(components)) app.component(name, component);
	},
} satisfies Theme;
