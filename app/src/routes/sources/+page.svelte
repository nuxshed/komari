<script lang="ts">
	import sourcesdata from '../../data/sources.json';

	let repo = $state('');
	let disabled = $state(new Set([3]));

	function toggle(i: number) {
		const s = new Set(disabled);
		s.has(i) ? s.delete(i) : s.add(i);
		disabled = s;
	}

	function switchstyle(on: boolean) {
		return `position:relative;width:42px;height:24px;border-radius:13px;border:0;cursor:pointer;flex:none;transition:background .18s;background:${on ? 'var(--accent)' : '#3a3e44'}`;
	}
	function knobstyle(on: boolean) {
		return `position:absolute;top:3px;left:${on ? '21px' : '3px'};width:18px;height:18px;border-radius:50%;background:#fff;transition:left .18s;pointer-events:none`;
	}
</script>

<section style="max-width:880px;margin:0 auto;padding:40px 48px 64px;animation:fade .25s ease">
	<h1 style="font:700 30px/1 'Sora',sans-serif;margin:0 0 8px;letter-spacing:-.02em">Sources</h1>
	<p style="color:#8b8e94;font-size:14.5px;margin:0 0 26px">Install Paperback-compatible extensions from a repository.</p>

	<div style="display:flex;gap:10px;margin-bottom:34px">
		<input
			bind:value={repo}
			placeholder="https://repo.example.com/extensions"
			style="flex:1;background:#1d1f23;border:1px solid rgba(255,255,255,.09);border-radius:10px;padding:13px 15px;color:#e9eaec;font-size:14.5px;outline:none;transition:border-color .15s"
			onfocus={e => (e.currentTarget as HTMLElement).style.borderColor='var(--accent)'}
			onblur={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,.09)'}
		/>
		<button style="display:flex;align-items:center;gap:7px;background:var(--accent);color:#fff;border:0;padding:0 20px;border-radius:10px;font:600 14px 'Hanken Grotesk';cursor:pointer">
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Add repo
		</button>
	</div>

	<div style="font:600 12px 'Hanken Grotesk';letter-spacing:.1em;text-transform:uppercase;color:#74777d;margin-bottom:12px">Installed · {sourcesdata.length}</div>

	<div style="display:flex;flex-direction:column;gap:10px">
		{#each sourcesdata as s, i}
			{@const on = !disabled.has(i)}
			<div style="display:flex;align-items:center;gap:16px;padding:16px 18px;background:#1c1e21;border:1px solid rgba(255,255,255,.06);border-radius:12px">
				<div style="width:42px;height:42px;flex:none;border-radius:10px;background:oklch(0.5 0.06 {s.hue});display:flex;align-items:center;justify-content:center;font:700 18px 'Sora',sans-serif;color:rgba(255,255,255,.7)">{s.name[0]}</div>
				<div style="flex:1;min-width:0">
					<div style="font:600 15px 'Hanken Grotesk';display:flex;align-items:center;gap:8px">
						{s.name}
						{#if s.update}
							<span style="font:600 10px 'Hanken Grotesk';color:var(--accent);background:color-mix(in srgb,var(--accent) 16%,transparent);padding:2px 6px;border-radius:5px">UPDATE</span>
						{/if}
					</div>
					<div style="font-size:12.5px;color:#74777d;margin-top:2px">{s.meta}</div>
				</div>
				{#if s.update}
					<button style="background:#26282c;color:#e3e4e6;border:1px solid rgba(255,255,255,.08);padding:8px 14px;border-radius:8px;font:600 13px 'Hanken Grotesk';cursor:pointer;transition:background .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='#2e3035'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='#26282c'}>Update</button>
				{/if}
				<button onclick={() => toggle(i)} style={switchstyle(on)}>
					<span style={knobstyle(on)}></span>
				</button>
			</div>
		{/each}
	</div>
</section>
