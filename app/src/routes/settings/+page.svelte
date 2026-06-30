<script lang="ts">
	import { getContext } from 'svelte';

	const accentctx = getContext<{ value: string; set: (v: string) => void }>('accent');

	const accents = [
		{ name: 'Red',    c: '#e5484d' },
		{ name: 'Amber',  c: '#dba514' },
		{ name: 'Green',  c: '#46a758' },
		{ name: 'Blue',   c: '#3e7bf2' },
		{ name: 'Violet', c: '#8e63d6' },
		{ name: 'Pink',   c: '#e0469b' }
	];

	let updfreq = $state('open');
	let offline = $state(true);

	function switchstyle(on: boolean) {
		return `position:relative;width:42px;height:24px;border-radius:13px;border:0;cursor:pointer;flex:none;transition:background .18s;background:${on ? 'var(--accent)' : '#3a3e44'}`;
	}
	function knobstyle(on: boolean) {
		return `position:absolute;top:3px;left:${on ? '21px' : '3px'};width:18px;height:18px;border-radius:50%;background:#fff;transition:left .18s;pointer-events:none`;
	}
</script>

<section style="max-width:720px;margin:0 auto;padding:40px 48px 64px;animation:fade .25s ease">
	<h1 style="font:700 30px/1 'Sora',sans-serif;margin:0 0 30px;letter-spacing:-.02em">Settings</h1>

	<!-- appearance -->
	<div style="font:600 12px 'Hanken Grotesk';letter-spacing:.1em;text-transform:uppercase;color:#74777d;margin-bottom:14px">Appearance</div>
	<div style="background:#1c1e21;border:1px solid rgba(255,255,255,.06);border-radius:13px;padding:20px 22px;margin-bottom:30px">
		<div style="display:flex;align-items:center;justify-content:space-between">
			<div>
				<div style="font:600 15px 'Hanken Grotesk'">Accent color</div>
				<div style="font-size:13px;color:#7a7d83;margin-top:3px">Used for highlights and actions</div>
			</div>
			<div style="display:flex;gap:11px">
				{#each accents as a}
					<button onclick={() => accentctx.set(a.c)} title={a.name} style="width:26px;height:26px;border-radius:50%;background:{a.c};border:2px solid {a.c===accentctx.value?'#fff':'transparent'};outline:{a.c===accentctx.value?'2px solid '+a.c:'none'};outline-offset:1px;cursor:pointer;padding:0;transition:all .15s"></button>
				{/each}
			</div>
		</div>
	</div>

	<!-- updates -->
	<div style="font:600 12px 'Hanken Grotesk';letter-spacing:.1em;text-transform:uppercase;color:#74777d;margin-bottom:14px">Updates</div>
	<div style="background:#1c1e21;border:1px solid rgba(255,255,255,.06);border-radius:13px;margin-bottom:30px">
		<div style="display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid rgba(255,255,255,.05)">
			<div>
				<div style="font:600 15px 'Hanken Grotesk'">Check for updates</div>
				<div style="font-size:13px;color:#7a7d83;margin-top:3px">Runs on app open — no background notifications</div>
			</div>
			<select bind:value={updfreq} style="background:#26282c;color:#e9eaec;border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:9px 12px;font-size:14px;outline:none;cursor:pointer">
				<option value="open">On app open</option>
				<option value="hourly">Every hour</option>
				<option value="daily">Once a day</option>
				<option value="manual">Manual only</option>
			</select>
		</div>
		<div style="display:flex;align-items:center;justify-content:space-between;padding:18px 22px">
			<div style="font-size:13.5px;color:#9a9da3">Last checked 2 min ago</div>
			<button style="background:#26282c;color:#e3e4e6;border:1px solid rgba(255,255,255,.08);padding:9px 15px;border-radius:9px;font:600 13px 'Hanken Grotesk';cursor:pointer;transition:background .15s" onmouseenter={e => (e.currentTarget as HTMLElement).style.background='#2e3035'} onmouseleave={e => (e.currentTarget as HTMLElement).style.background='#26282c'}>Check now</button>
		</div>
	</div>

	<!-- offline -->
	<div style="font:600 12px 'Hanken Grotesk';letter-spacing:.1em;text-transform:uppercase;color:#74777d;margin-bottom:14px">Offline downloads</div>
	<div style="background:#1c1e21;border:1px solid rgba(255,255,255,.06);border-radius:13px;margin-bottom:30px">
		<div style="display:flex;align-items:center;justify-content:space-between;padding:18px 22px;border-bottom:1px solid rgba(255,255,255,.05)">
			<div>
				<div style="font:600 15px 'Hanken Grotesk'">Save chapters offline</div>
				<div style="font-size:13px;color:#7a7d83;margin-top:3px">Stored locally in this browser</div>
			</div>
			<button onclick={() => offline = !offline} style={switchstyle(offline)}>
				<span style={knobstyle(offline)}></span>
			</button>
		</div>
		<div style="display:flex;align-items:center;justify-content:space-between;padding:18px 22px">
			<div style="font-size:13.5px;color:#9a9da3">Storage used</div>
			<div style="font-size:13.5px;color:#e3e4e6;font-weight:600">214 MB · 38 chapters</div>
		</div>
	</div>

	<!-- tracking -->
	<div style="font:600 12px 'Hanken Grotesk';letter-spacing:.1em;text-transform:uppercase;color:#74777d;margin-bottom:14px">Tracking</div>
	<div style="background:#1c1e21;border:1px solid rgba(255,255,255,.06);border-radius:13px;padding:18px 22px;display:flex;align-items:center;justify-content:space-between">
		<div style="display:flex;align-items:center;gap:13px">
			<div style="width:38px;height:38px;border-radius:9px;background:#2b6cb0;display:flex;align-items:center;justify-content:center;font:700 15px 'Sora',sans-serif;color:#fff">A</div>
			<div>
				<div style="font:600 15px 'Hanken Grotesk'">AniList</div>
				<div style="font-size:13px;color:#7a7d83;margin-top:2px">Not connected</div>
			</div>
		</div>
		<button style="background:var(--accent);color:#fff;border:0;padding:10px 18px;border-radius:9px;font:600 13.5px 'Hanken Grotesk';cursor:pointer">Connect</button>
	</div>
</section>
