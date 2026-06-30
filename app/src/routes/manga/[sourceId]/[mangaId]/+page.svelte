<script lang="ts">
	import { page } from '$app/state';
	import manga from '../../../../data/manga.json';

	const id = $derived(Number(page.params.mangaId));
	const m = $derived(manga.find(x => x.id === id) ?? manga[0]);

	let inlibrary = $state(true);
	let sortasc = $state(false);
	let trackopen = $state(false);
	let tracksel = $state<number | null>(null);
	let trackquery = $derived(m.title);
	let trackstatus = $state('CURRENT');
	let trackprog = $derived(m.read);

	const chapters = $derived.by(() => {
		const n = m.chapters;
		const base = new Date(2025, 5, 18);
		const list = [];
		for (let i = n; i >= 1; i--) {
			const d = new Date(base);
			d.setDate(d.getDate() - (n - i) * 4);
			list.push({
				num: i,
				title: `Chapter ${i}`,
				date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
				read: i <= m.read,
				downloaded: i > n - 4
			});
		}
		return sortasc ? list.reverse() : list;
	});

	const readlabel = $derived(
		m.read > 0
			? `Resume Ch. ${Math.min(m.read + 1, m.chapters)}`
			: 'Start reading'
	);

	const trackresults = $derived([
		{ title: m.title, meta: `MANGA · ${m.year} · ${m.chapters} ch` },
		{ title: m.title + ': Side Stories', meta: `ONE_SHOT · ${m.year + 1}` },
		{ title: m.title + ' (Official Color)', meta: `MANGA · ${m.year + 2} · ${m.chapters} ch` }
	]);
</script>

<section style="animation:fade .25s ease">
	<div style="position:relative;padding:40px 48px 30px;max-width:1180px;margin:0 auto">
		<a href="/" style="display:flex;align-items:center;gap:6px;background:transparent;border:0;color:#9a9da3;font:500 14px 'Hanken Grotesk';cursor:pointer;padding:0;margin-bottom:26px;text-decoration:none;transition:color .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.color='#e9eaec'} onmouseleave={e => (e.currentTarget as HTMLElement).style.color='#9a9da3'}>
			<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Back
		</a>

		<div style="display:flex;gap:34px;align-items:flex-start">
			<div style="width:210px;flex:none;aspect-ratio:2/3;border-radius:12px;background:oklch(0.5 0.055 {m.hue});position:relative;overflow:hidden;box-shadow:0 14px 40px rgba(0,0,0,.4)">
				<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 78px 'Sora',sans-serif;color:rgba(255,255,255,.13)">{m.title[0]}</span>
			</div>

			<div style="flex:1;min-width:0;padding-top:4px">
				<div style="display:flex;align-items:center;gap:10px;color:#7a7d83;font-size:13px;margin-bottom:9px">
					<span style="color:var(--accent);font-weight:600">{m.status}</span>
					<span>·</span>
					<span>{m.year}</span>
					<span>·</span>
					<span>{m.source}</span>
				</div>
				<h1 style="font:700 36px/1.08 'Sora',sans-serif;letter-spacing:-.02em;margin:0 0 8px">{m.title}</h1>
				<div style="color:#9a9da3;font-size:15px;margin-bottom:18px">{m.author}</div>

				<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px">
					{#each m.genres as g}
						<span style="font:500 12.5px 'Hanken Grotesk';color:#b4b7bc;background:#26282c;padding:5px 11px;border-radius:7px">{g}</span>
					{/each}
				</div>

				<p style="color:#b2b5ba;font-size:15px;line-height:1.65;max-width:640px;margin:0 0 26px;text-wrap:pretty">{m.desc}</p>

				<div style="display:flex;gap:11px;flex-wrap:wrap">
					<button style="display:flex;align-items:center;gap:8px;background:var(--accent);color:#fff;border:0;padding:12px 22px;border-radius:10px;font:600 14.5px 'Hanken Grotesk';cursor:pointer">
						<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg>{readlabel}
					</button>

					<button
						onclick={() => inlibrary = !inlibrary}
						style="display:flex;align-items:center;gap:8px;background:{inlibrary?'color-mix(in srgb,var(--accent) 16%,transparent)':'#26282c'};color:{inlibrary?'var(--accent)':'#e3e4e6'};border:1px solid {inlibrary?'color-mix(in srgb,var(--accent) 40%,transparent)':'rgba(255,255,255,.08)'};padding:12px 18px;border-radius:10px;font:600 14px 'Hanken Grotesk';cursor:pointer;transition:all .15s"
					>
						{inlibrary ? 'In Library' : 'Add to Library'}
					</button>

					<button onclick={() => trackopen = true} style="display:flex;align-items:center;gap:8px;background:#26282c;color:#e3e4e6;border:1px solid rgba(255,255,255,.08);padding:12px 18px;border-radius:10px;font:600 14px 'Hanken Grotesk';cursor:pointer;transition:background .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='#2e3035'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='#26282c'}>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l2.4 5.3 5.6.5-4.2 3.8 1.2 5.5L12 16.9 6.8 19.4 8 13.9 3.8 10.1l5.6-.5z"/></svg>Track
					</button>

					<button aria-label="Download" style="display:flex;align-items:center;gap:8px;background:#26282c;color:#e3e4e6;border:1px solid rgba(255,255,255,.08);padding:12px 16px;border-radius:10px;font:600 14px 'Hanken Grotesk';cursor:pointer;transition:background .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='#2e3035'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='#26282c'}>
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 11l5 4 5-4"/><path d="M5 20h14"/></svg>
					</button>
				</div>
			</div>
		</div>
	</div>

	<div style="max-width:1180px;margin:0 auto;padding:14px 48px 70px">
		<div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.07);padding-bottom:14px;margin-bottom:6px">
			<h2 style="font:600 17px 'Sora',sans-serif;margin:0">{m.chapters} chapters</h2>
			<button onclick={() => sortasc = !sortasc} style="display:flex;align-items:center;gap:7px;background:transparent;border:0;color:#9a9da3;font:500 13.5px 'Hanken Grotesk';cursor:pointer;transition:color .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.color='#e9eaec'} onmouseleave={e => (e.currentTarget as HTMLElement).style.color='#9a9da3'}>
				<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v16M7 20l-3-3M7 4l3 3M17 20V4M17 4l-3 3M17 20l3-3"/></svg>
				{sortasc ? 'Oldest first' : 'Newest first'}
			</button>
		</div>

		{#each chapters as c}
			<div style="display:flex;align-items:center;gap:14px;padding:13px 6px;border-bottom:1px solid rgba(255,255,255,.045);cursor:pointer;transition:background .12s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,.025)'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='transparent'}>
				<div style="flex:1;min-width:0">
					<div style="font:600 14.5px 'Hanken Grotesk';color:{c.read?'#6f7278':'#e6e7e9'}">{c.title}</div>
					<div style="font-size:12.5px;color:#6f7278;margin-top:2px">{c.date}</div>
				</div>
				{#if c.downloaded}
					<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#56b27a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-11"/></svg>
				{/if}
				{#if c.read}
					<span style="font:500 11px 'Hanken Grotesk';color:#6f7278">Read</span>
				{/if}
			</div>
		{/each}
	</div>
</section>

<!-- track modal -->
{#if trackopen}
	<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
	<div onclick={() => trackopen = false} style="position:fixed;inset:0;z-index:50;background:rgba(10,11,12,.66);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:24px;animation:fade .18s ease">
		<!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
		<div onclick={e => e.stopPropagation()} style="width:520px;max-width:100%;max-height:86vh;overflow-y:auto;background:#1a1c1f;border:1px solid rgba(255,255,255,.09);border-radius:16px;box-shadow:0 30px 80px rgba(0,0,0,.6);animation:pop .22s ease">
			<div style="display:flex;align-items:center;justify-content:space-between;padding:20px 22px;border-bottom:1px solid rgba(255,255,255,.07)">
				<div style="display:flex;align-items:center;gap:11px">
					<div style="width:30px;height:30px;border-radius:8px;background:#2b6cb0;display:flex;align-items:center;justify-content:center;font:700 14px 'Sora',sans-serif;color:#fff">A</div>
					<div style="font:600 16px 'Sora',sans-serif">Track on AniList</div>
				</div>
				<button onclick={() => trackopen = false} style="background:transparent;border:0;color:#8b8e94;cursor:pointer;padding:4px;transition:color .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.color='#e9eaec'} onmouseleave={e => (e.currentTarget as HTMLElement).style.color='#8b8e94'}>
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
				</button>
			</div>

			<div style="padding:18px 22px">
				<input bind:value={trackquery} style="width:100%;background:#26282c;border:1px solid rgba(255,255,255,.09);border-radius:10px;padding:12px 14px;color:#e9eaec;font-size:14.5px;outline:none;margin-bottom:16px;transition:border-color .15s" onfocus={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'} onblur={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,.09)'} />

				<div style="display:flex;flex-direction:column;gap:8px">
					{#each trackresults as r, i}
						<button onclick={() => tracksel = i} style="display:flex;align-items:center;gap:12px;padding:10px;border-radius:10px;cursor:pointer;border:1px solid {tracksel===i?'color-mix(in srgb,var(--accent) 50%,transparent)':'rgba(255,255,255,.06)'};background:{tracksel===i?'color-mix(in srgb,var(--accent) 9%,transparent)':'#202225'};text-align:left;transition:all .15s">
							<div style="width:38px;flex:none;aspect-ratio:2/3;border-radius:5px;background:oklch(0.5 0.055 {m.hue});position:relative;overflow:hidden">
								<span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 16px 'Sora',sans-serif;color:rgba(255,255,255,.14)">{m.title[0]}</span>
							</div>
							<div style="flex:1;min-width:0">
								<div style="font:600 14px 'Hanken Grotesk';white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{r.title}</div>
								<div style="font-size:12px;color:#7a7d83;margin-top:2px">{r.meta}</div>
							</div>
							{#if tracksel === i}
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-11"/></svg>
							{/if}
						</button>
					{/each}
				</div>

				{#if tracksel !== null}
					<div style="margin-top:20px;padding-top:18px;border-top:1px solid rgba(255,255,255,.07);display:grid;grid-template-columns:1fr 1fr;gap:14px">
						<div>
							<div style="font:600 11.5px 'Hanken Grotesk';letter-spacing:.06em;text-transform:uppercase;color:#74777d;margin-bottom:7px">Status</div>
							<select bind:value={trackstatus} style="width:100%;background:#26282c;color:#e9eaec;border:1px solid rgba(255,255,255,.09);border-radius:9px;padding:10px 12px;font-size:14px;outline:none;cursor:pointer">
								<option value="CURRENT">Reading</option>
								<option value="PLANNING">Planning</option>
								<option value="COMPLETED">Completed</option>
								<option value="PAUSED">Paused</option>
								<option value="DROPPED">Dropped</option>
							</select>
						</div>
						<div>
							<div style="font:600 11.5px 'Hanken Grotesk';letter-spacing:.06em;text-transform:uppercase;color:#74777d;margin-bottom:7px">Chapter progress</div>
							<input bind:value={trackprog} type="number" style="width:100%;background:#26282c;color:#e9eaec;border:1px solid rgba(255,255,255,.09);border-radius:9px;padding:10px 12px;font-size:14px;outline:none" />
						</div>
					</div>
					<div style="display:flex;gap:10px;margin-top:20px">
						<button onclick={() => trackopen = false} style="flex:1;background:var(--accent);color:#fff;border:0;padding:12px;border-radius:10px;font:600 14.5px 'Hanken Grotesk';cursor:pointer">Save to AniList</button>
						<button onclick={() => trackopen = false} style="background:#26282c;color:#e3e4e6;border:1px solid rgba(255,255,255,.08);padding:12px 18px;border-radius:10px;font:600 14px 'Hanken Grotesk';cursor:pointer;transition:background .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='#2e3035'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='#26282c'}>Cancel</button>
					</div>
				{/if}
			</div>
		</div>
	</div>
{/if}
