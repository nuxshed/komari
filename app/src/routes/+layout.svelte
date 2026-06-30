<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { page } from '$app/state';
	import { setContext } from 'svelte';

	let { children } = $props();

	let accent = $state('#e5484d');

	setContext('accent', {
		get value() { return accent; },
		set: (v: string) => { accent = v; }
	});

	const p = $derived(page.url.pathname);
	const active = $derived({
		library: p === '/' || p.startsWith('/manga'),
		browse: p === '/browse',
		history: p === '/history',
		sources: p === '/sources',
		settings: p === '/settings'
	});

	function navstyle(on: boolean) {
		return `display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:54px;padding:10px 0;border:0;border-radius:11px;cursor:pointer;font:600 9.5px 'Hanken Grotesk',sans-serif;transition:color .15s,background .15s;background:${on ? 'color-mix(in srgb,var(--accent) 13%,transparent)' : 'transparent'};color:${on ? 'var(--accent)' : '#80838a'};text-decoration:none;`;
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>Komari</title>
</svelte:head>

<div style="--accent:{accent}" class="flex h-screen w-full overflow-hidden bg-[#161719] text-[#e9eaec]">
	<nav class="flex w-[74px] flex-none flex-col items-center gap-[6px] border-r border-white/[.06] bg-[#131416] px-[10px] py-[14px]">
		<a href="/" style="width:34px;height:34px;border-radius:9px;background:var(--accent);display:flex;align-items:center;justify-content:center;margin-bottom:14px;flex:none;text-decoration:none">
			<div style="width:13px;height:13px;background:#fff;transform:rotate(45deg);border-radius:2px"></div>
		</a>

		<a href="/" style={navstyle(active.library)} title="Library">
			<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5"/></svg>
			<span>Library</span>
		</a>

		<a href="/browse" style={navstyle(active.browse)} title="Search">
			<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="20.5" y1="20.5" x2="16" y2="16"/></svg>
			<span>Search</span>
		</a>

		<a href="/history" style={navstyle(active.history)} title="History">
			<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>
			<span>History</span>
		</a>

		<a href="/sources" style={navstyle(active.sources)} title="Sources">
			<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3.5 7.5 12 12l8.5-4.5L12 3Z"/><path d="M3.5 12 12 16.5 20.5 12"/><path d="M3.5 16.5 12 21l8.5-4.5"/></svg>
			<span>Sources</span>
		</a>

		<div class="flex-1"></div>

		<a href="/settings" style={navstyle(active.settings)} title="Settings">
			<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/><circle cx="9" cy="9" r="2.4" fill="#131416"/><circle cx="15" cy="15" r="2.4" fill="#131416"/></svg>
			<span>Settings</span>
		</a>
	</nav>

	<main class="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
		{@render children()}
	</main>
</div>
