<script lang="ts">
	import manga from '../../data/manga.json';

	let query = $state('');

	const results = $derived(
		query.trim()
			? manga.filter(m =>
					(m.title + ' ' + m.author + ' ' + m.genres.join(' '))
						.toLowerCase()
						.includes(query.trim().toLowerCase())
				)
			: manga
	);
</script>

<section style="max-width:1180px;margin:0 auto;padding:40px 48px 64px;animation:fade .25s ease">
	<h1 style="font:700 30px/1 'Sora',sans-serif;margin:0 0 22px;letter-spacing:-.02em">Search</h1>

	<div style="position:relative;margin-bottom:14px">
		<svg style="position:absolute;left:16px;top:50%;transform:translateY(-50%);color:#74777d" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20.5" y1="20.5" x2="16" y2="16"/></svg>
		<input
			bind:value={query}
			placeholder="Search all installed sources…"
			style="width:100%;background:#1d1f23;border:1px solid rgba(255,255,255,.09);border-radius:11px;padding:15px 16px 15px 46px;color:#e9eaec;font-size:15.5px;outline:none;transition:border-color .15s"
			onfocus={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'}
			onblur={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,.09)'}
		/>
	</div>

	<div style="color:#74777d;font-size:13px;margin-bottom:24px">{results.length} results across 3 sources</div>

	<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:26px 22px">
		{#each results as m}
			<a href="/manga/{m.sourceid}/{m.id}" style="cursor:pointer;text-decoration:none;color:inherit;transition:transform .18s ease;display:block" onmouseenter={e => (e.currentTarget as HTMLElement).style.transform='translateY(-5px)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.transform='none'}>
				<div style="position:relative;aspect-ratio:2/3;border-radius:9px;background:oklch(0.5 0.055 {m.hue});overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.05)">
					<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 56px 'Sora',sans-serif;color:rgba(255,255,255,.12)">{m.title[0]}</span>
					<span style="position:absolute;bottom:8px;left:8px;background:rgba(0,0,0,.55);backdrop-filter:blur(4px);color:#cfd1d5;font:500 10.5px 'Hanken Grotesk';padding:3px 7px;border-radius:5px">{m.source}</span>
				</div>
				<div style="margin-top:9px;font:600 13.5px/1.3 'Hanken Grotesk';color:#e3e4e6;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">{m.title}</div>
				<div style="margin-top:2px;font-size:12px;color:#74777d">{m.author}</div>
			</a>
		{/each}
	</div>
</section>
