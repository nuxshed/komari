<script lang="ts">
	import manga from '../../data/manga.json';
	import history from '../../data/history.json';

	const items = history.map(h => {
		const m = manga[h.mangaid];
		return { ...m, ch: h.ch, when: h.when };
	});
</script>

<section style="max-width:820px;margin:0 auto;padding:40px 48px 64px;animation:fade .25s ease">
	<h1 style="font:700 30px/1 'Sora',sans-serif;margin:0 0 26px;letter-spacing:-.02em">History</h1>

	<div style="display:flex;flex-direction:column;gap:8px">
		{#each items as h}
			<div style="display:flex;align-items:center;gap:16px;padding:12px;border-radius:12px;cursor:pointer;transition:background .12s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,.03)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='transparent'}>
				<a href="/manga/{h.sourceid}/{h.id}" style="display:contents;text-decoration:none;color:inherit">
					<div style="width:50px;flex:none;aspect-ratio:2/3;border-radius:7px;background:oklch(0.5 0.055 {h.hue});position:relative;overflow:hidden">
						<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 22px 'Sora',sans-serif;color:rgba(255,255,255,.13)">{h.title[0]}</span>
					</div>
					<div style="flex:1;min-width:0">
						<div style="font:600 15px 'Hanken Grotesk';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{h.title}</div>
						<div style="font-size:13px;color:#7a7d83;margin-top:3px">Chapter {h.ch} · {h.when}</div>
					</div>
				</a>
				<a href="/manga/{h.sourceid}/{h.id}" style="flex:none;display:flex;align-items:center;gap:7px;background:#26282c;color:#e3e4e6;border:1px solid rgba(255,255,255,.08);padding:9px 15px;border-radius:9px;font:600 13px 'Hanken Grotesk';cursor:pointer;text-decoration:none;transition:background .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='#2e3035'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='#26282c'}>
					<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>Continue
				</a>
			</div>
		{/each}
	</div>
</section>
