<script lang="ts">
	import manga from '../data/manga.json';
	import history from '../data/history.json';

	const libids = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
	const shelves: Record<number, string> = { 0: 'reading', 1: 'reading', 2: 'completed', 3: 'completed', 4: 'onhold', 5: 'reading', 6: 'reading', 7: 'completed', 8: 'reading', 9: 'reading' };

	let shelf = $state('all');

	const library = $derived(
		manga
			.filter(m => libids.has(m.id))
			.filter(m => shelf === 'all' || shelves[m.id] === shelf)
	);

	const last = manga[history[0].mangaid];
	const lastread = history[0].ch;
	const lastpct = Math.round((lastread / last.chapters) * 100);

	const shelflist = [
		{ key: 'all', label: 'All' },
		{ key: 'reading', label: 'Reading' },
		{ key: 'completed', label: 'Completed' },
		{ key: 'onhold', label: 'On Hold' }
	];
</script>

<section style="max-width:1180px;margin:0 auto;padding:40px 48px 64px;animation:fade .25s ease">
	<div class="mb-7 flex items-baseline justify-between gap-4">
		<h1 style="font:700 30px/1 'Sora',sans-serif;margin:0;letter-spacing:-.02em">Library</h1>
		<div style="display:flex;align-items:center;gap:7px;color:#7a7d83;font-size:13px">
			<span style="width:6px;height:6px;border-radius:50%;background:#56b27a"></span>
			Updates checked 2 min ago
		</div>
	</div>

	<!-- continue reading hero -->
	<a href="/manga/{last.sourceid}/{last.id}" style="display:flex;gap:22px;padding:20px;border-radius:14px;background:linear-gradient(180deg,#1d1f23,#191b1e);border:1px solid rgba(255,255,255,.06);margin-bottom:34px;cursor:pointer;text-decoration:none;color:inherit;transition:border-color .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,.12)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,.06)'}>
		<div style="width:88px;flex:none;aspect-ratio:2/3;border-radius:8px;background:oklch(0.5 0.055 {last.hue});position:relative;overflow:hidden">
			<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 40px 'Sora',sans-serif;color:rgba(255,255,255,.13)">{last.title[0]}</span>
		</div>
		<div style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center">
			<div style="font:600 11px 'Hanken Grotesk';letter-spacing:.14em;text-transform:uppercase;color:var(--accent);margin-bottom:7px">Continue reading</div>
			<div style="font:700 23px/1.15 'Sora',sans-serif;letter-spacing:-.01em;margin-bottom:5px">{last.title}</div>
			<div style="color:#8b8e94;font-size:14px;margin-bottom:16px">Chapter {lastread} · {last.chapters} chapters total</div>
			<div style="display:flex;align-items:center;gap:16px;max-width:440px">
				<div style="flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.09);overflow:hidden">
					<div style="height:100%;width:{lastpct}%;background:var(--accent);border-radius:3px"></div>
				</div>
				<span style="color:#7a7d83;font-size:12px;flex:none">{lastpct}%</span>
			</div>
		</div>
		<div style="align-self:center;flex:none;display:flex;align-items:center;gap:8px;background:var(--accent);color:#fff;border:0;padding:11px 20px;border-radius:9px;font:600 14px 'Hanken Grotesk'">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>Resume
		</div>
	</a>

	<!-- shelf chips -->
	<div class="mb-[22px] flex flex-wrap gap-[9px]">
		{#each shelflist as s}
			<button onclick={() => shelf = s.key} style="border:1px solid {shelf===s.key?'transparent':'rgba(255,255,255,.1)'};background:{shelf===s.key?'var(--accent)':'transparent'};color:{shelf===s.key?'#fff':'#9a9da3'};padding:8px 16px;border-radius:9px;font:600 13px 'Hanken Grotesk';cursor:pointer;transition:all .15s">
				{s.label}
			</button>
		{/each}
	</div>

	<!-- grid -->
	<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(146px,1fr));gap:26px 22px">
		{#each library as m}
			{@const unread = Math.max(0, m.chapters - m.read)}
			<a href="/manga/{m.sourceid}/{m.id}" style="cursor:pointer;text-decoration:none;color:inherit;transition:transform .18s ease;display:block" onmouseenter={e => (e.currentTarget as HTMLElement).style.transform='translateY(-5px)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.transform='none'}>
				<div style="position:relative;aspect-ratio:2/3;border-radius:9px;background:oklch(0.5 0.055 {m.hue});overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.28);border:1px solid rgba(255,255,255,.05)">
					<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 56px 'Sora',sans-serif;color:rgba(255,255,255,.12)">{m.title[0]}</span>
					{#if unread > 0}
						<span style="position:absolute;top:8px;right:8px;background:var(--accent);color:#fff;font:600 11px 'Hanken Grotesk';padding:3px 7px;border-radius:6px;box-shadow:0 2px 6px rgba(0,0,0,.3)">{unread}</span>
					{/if}
				</div>
				<div style="margin-top:9px;font:600 13.5px/1.3 'Hanken Grotesk';color:#e3e4e6;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">{m.title}</div>
				<div style="margin-top:2px;font-size:12px;color:#74777d">Ch. {m.read} / {m.chapters}</div>
			</a>
		{/each}
	</div>
</section>
