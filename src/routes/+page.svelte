<script>
	import Nav from '../lib/components/nav.svelte';
	import About from '../lib/components/about.svelte';
	import Projects from '../lib/components/projects.svelte';
	import Experience from '../lib/components/experience.svelte';
	import ContactMe from '../lib/components/contactme.svelte';
</script>

<svelte:head>
	<title>Ville Vartiainen — Senior Software Engineer</title>
	<meta
		name="description"
		content="I’m Ville Vartiainen, a senior software engineer and AI-native developer in Turku, Finland. I build full-stack applications and cloud infrastructure."
	/>
</svelte:head>

<Nav />
<main>
	<About />
	<Projects />
	<Experience />
</main>
<ContactMe />
