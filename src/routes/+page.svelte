<script>
	import Nav from '../lib/components/nav.svelte';
	import About from '../lib/components/about.svelte';
	import Projects from '../lib/components/projects.svelte';
	import Experience from '../lib/components/experience.svelte';
	import ContactMe from '../lib/components/contactme.svelte';
</script>

<svelte:head>
	<title>Ville Vartiainen — Senior Software Engineer</title>
	<link rel="canonical" href="https://vartiainen.io/" />
	<meta
		name="description"
		content="I’m Ville Vartiainen, a senior software engineer in Turku, Finland. I work across full-stack development, cloud, software architecture and developer tooling."
	/>
</svelte:head>

<Nav />
<main>
	<About />
	<Projects />
	<Experience />
</main>
<ContactMe />
