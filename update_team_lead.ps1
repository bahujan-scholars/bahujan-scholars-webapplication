$path = 'C:\Users\ADMIN\Downloads\index.html'
$content = [System.IO.File]::ReadAllText($path)

function Replace-Once {
  param(
    [string]$Text,
    [string]$Old,
    [string]$New,
    [string]$Label
  )
  if ([string]::IsNullOrWhiteSpace($Label)) {
    $Label = ($Old -split "`r?`n" | Select-Object -First 1).Trim()
  }
  if ($Label -eq 'renderTeamLeadPage' -or $Label -like 'function renderInsights*') {
    $pattern = '(?ms)^    /\* ================================================================= \*/\r?\n    /\*  CO-PILOT\s+\*/'
    if (-not [regex]::IsMatch($Text, $pattern)) { throw "Missing replacement target: $Label" }
    return [regex]::Replace($Text, $pattern, $New, 1)
  }
  if ($Label -eq 'palette views') {
    $pattern = "      const views = \['home', 'work', 'agents', 'skills', 'flows', 'studio', 'insights'\];\r?\n      const viewLabels = \{ home: 'Home', work: 'Work', agents: 'Agents', skills: 'Skills', flows: 'Workflow templates', studio: 'Studio', insights: 'Insights' \};"
    if (-not [regex]::IsMatch($Text, $pattern)) { throw "Missing replacement target: $Label" }
    return [regex]::Replace($Text, $pattern, $New, 1)
  }
  if ($Label -eq 'wireGlobals team listeners') {
    $marker = '// agent run test'
    $idx = $Text.IndexOf($marker)
    if ($idx -lt 0) { throw "Missing replacement target: $Label" }
    return $Text.Substring(0, $idx) + $New + $Text.Substring($idx)
  }
  if ($Label -eq 'init render team') {
    $pattern = 'renderInsights\(\);\r?\n\s*wireStudio\(\);'
    if (-not [regex]::IsMatch($Text, $pattern)) { throw "Missing replacement target: $Label" }
    return [regex]::Replace($Text, $pattern, $New, 1)
  }
  if (-not $Text.Contains($Old)) { throw "Missing replacement target: $Label" }
  return $Text.Replace($Old, $New)
}

$content = Replace-Once $content @'
      studio: { nodes: [], edges: [], selected: null, drag: null, connect: null, zoom: 1, nlOpen: false },
'@ @'
      studio: { nodes: [], edges: [], selected: null, drag: null, connect: null, zoom: 1, nlOpen: false },
      teamLead: { query: '', skill: 'all', status: 'all', from: '', to: '', selectedId: null, members: [] },
'@ 'state.teamLead'

$content = [regex]::Replace(
  $content,
  "      skills: \['Skills', 'Library'\], insights: \['Insights', 'Last 14 days'\],",
  "      team: ['Team Lead', 'Roster & performance'],`r`n      skills: ['Skills', 'Library'], insights: ['Insights', 'Last 14 days'],",
  1
)

$content = [regex]::Replace(
  $content,
  "byId\('stage'\)\.scrollTop = 0;",
  "byId('stage').scrollTop = 0;`r`n      if (v === 'team') renderTeamLeadPage();",
  1
)

$content = Replace-Once $content @'
        <!-- ==================== BUILD ==================== -->
'@ @'
        <section data-view="team" id="team-view" class="hidden-view px-10 py-10">
          <div class="flex items-end justify-between gap-4 mb-6">
            <div>
              <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-1">Team lead</div>
              <h1 class="text-[28px] font-medium tracking-tight">See every agent, ticket, and breach in one place.</h1>
              <p class="text-[13.5px] text-ink-500 mt-2 max-w-[760px]">Filter by joined date, skill, and status. Open a full insight on any agent, or deactivate a roster slot when coverage changes.</p>
            </div>
          </div>

          <div class="grid grid-cols-5 gap-4 mb-6" id="team-kpis"></div>

          <div class="bg-white border border-edge rounded-[12px] p-4 mb-6">
            <div class="grid grid-cols-12 gap-3 items-end">
              <label class="col-span-4">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-1">Search</div>
                <input id="team-search" type="text" placeholder="Search agent, ticket, queue, skill..." class="w-full h-9 px-3 border border-edge rounded-md bg-paper text-[13px] focus:outline-none focus:bg-white focus:border-brand-700" />
              </label>
              <label class="col-span-2">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-1">Joined from</div>
                <input id="team-from" type="date" class="w-full h-9 px-3 border border-edge rounded-md bg-paper text-[13px] focus:outline-none focus:bg-white focus:border-brand-700" />
              </label>
              <label class="col-span-2">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-1">Joined to</div>
                <input id="team-to" type="date" class="w-full h-9 px-3 border border-edge rounded-md bg-paper text-[13px] focus:outline-none focus:bg-white focus:border-brand-700" />
              </label>
              <label class="col-span-2">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-1">Status</div>
                <select id="team-status" class="w-full h-9 px-3 border border-edge rounded-md bg-paper text-[13px] focus:outline-none focus:bg-white focus:border-brand-700">
                  <option value="all">All statuses</option>
                  <option value="available">Available</option>
                  <option value="busy">Busy</option>
                  <option value="acw">ACW</option>
                  <option value="away">Away</option>
                  <option value="inactive">Inactive</option>
                </select>
              </label>
              <div class="col-span-2 flex justify-end">
                <button id="team-reset" type="button" class="h-9 px-3.5 rounded-md border border-edge text-[12.5px] text-ink-700 hover:border-ink-300 flex items-center gap-2">
                  <svg class="w-3.5 h-3.5 text-ink-400"><use href="#icon-x"/></svg>
                  Reset filters
                </button>
              </div>
            </div>
            <div class="mt-4 flex items-center gap-2 flex-wrap">
              <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">Skills</div>
              <div id="team-skill-pills" class="flex flex-wrap gap-1.5"></div>
            </div>
          </div>

          <div class="bg-white border border-edge rounded-[12px] overflow-hidden">
            <div class="px-5 py-3 edge-b flex items-center justify-between gap-4">
              <div>
                <div class="text-[13px] font-medium">Roster</div>
                <div class="text-[11.5px] text-ink-500 mt-0.5">Current tickets, open load, breached items, and performance. Sorted by risk first.</div>
              </div>
              <div class="text-[11.5px] text-ink-500" id="team-result-count"></div>
            </div>
            <div class="overflow-x-auto scroll-pane">
              <table class="min-w-[1520px] w-full text-[12.5px]">
                <thead class="bg-paper text-ink-500 text-[11px] uppercase tracking-[0.06em]">
                  <tr class="edge-b">
                    <th class="py-3 px-5 text-left font-medium">Agent</th>
                    <th class="py-3 px-4 text-left font-medium">Function</th>
                    <th class="py-3 px-4 text-left font-medium">Status</th>
                    <th class="py-3 px-4 text-left font-medium">Joined</th>
                    <th class="py-3 px-4 text-left font-medium">Skills</th>
                    <th class="py-3 px-4 text-left font-medium">Current</th>
                    <th class="py-3 px-4 text-left font-medium">Open</th>
                    <th class="py-3 px-4 text-left font-medium">Breached</th>
                    <th class="py-3 px-4 text-left font-medium">Performance</th>
                    <th class="py-3 px-4 text-left font-medium">Last active</th>
                    <th class="py-3 px-5 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody id="team-table-body" class="divide-y divide-edge"></tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- ==================== BUILD ==================== -->
'@ 'team-view section'

$content = [regex]::Replace(
  $content,
  "(?m)^  <!-- ================================================================== -->\r?\n  <!-- CO-PILOT DRAWER.*?$",
  @'
  <div class="modal-wrap" id="team-insight-wrap">
    <div class="modal-bg" id="team-insight-bg"></div>
    <div class="modal" style="width:920px">
      <div class="px-6 py-4 edge-b flex items-center justify-between">
        <div class="min-w-0">
          <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium" id="team-insight-kicker">Full insight</div>
          <div class="text-[17px] font-medium tracking-tight mt-0.5" id="team-insight-title">Agent</div>
          <div class="text-[11.5px] text-ink-500 mt-1" id="team-insight-subtitle"></div>
        </div>
        <button id="btn-close-team-insight" class="w-8 h-8 rounded-md hover:bg-ink-50 flex items-center justify-center"><svg class="w-4 h-4 text-ink-500"><use href="#icon-x"/></svg></button>
      </div>
      <div class="flex-1 overflow-y-auto scroll-pane px-6 py-5" id="team-insight-body"></div>
      <div class="px-6 py-3 edge-t flex items-center justify-between bg-paper">
        <div class="text-[11.5px] text-ink-500" id="team-insight-meta"></div>
        <div class="flex items-center gap-2">
          <button id="team-insight-toggle" class="h-9 px-3.5 rounded-md border border-edge text-[13px] text-ink-700 hover:border-ink-300">Deactivate</button>
          <button id="team-insight-close" class="h-9 px-3.5 rounded-md bg-ink-900 text-white text-[13px] font-medium">Close</button>
        </div>
      </div>
    </div>
  </div>

  <!-- ================================================================== -->
  <!-- CO-PILOT DRAWER                                                      -->
'@,
  1
)

$content = [regex]::Replace(
  $content,
  "    const ME = TEAM\[0\];",
  @'
    const ME = TEAM[0];

    const TEAM_LEAD_EXTRA = {
      sk: {
        joined: '2023-03-14',
        performance: 96,
        breached: 1,
        currentTicket: 'TKT-2041',
        currentTicketTitle: 'Dividend not received - 3rd follow-up',
        lastActive: '2m ago',
        riskNote: 'VIP dividend follow-up and payout reconciliation.',
        ticketList: [
          { id: 'TKT-2041', title: 'Dividend not received - 3rd follow-up', sla: 'Breached 4h' },
          { id: 'TKT-2038', title: 'Dividend payment correction', sla: '12h left' },
          { id: 'TKT-1999', title: 'Folio reconciliation', sla: '18h left' },
        ],
      },
      am: {
        joined: '2024-01-09',
        performance: 92,
        breached: 0,
        currentTicket: 'LEAD-7721',
        currentTicketTitle: 'Enterprise tier inquiry',
        lastActive: '6m ago',
        riskNote: 'Mid-market qualification and routing.',
        ticketList: [
          { id: 'LEAD-7721', title: 'Enterprise tier inquiry', sla: '2h left' },
          { id: 'LEAD-7714', title: 'Demo scheduling', sla: '5h left' },
          { id: 'LEAD-7698', title: 'Pricing follow-up', sla: '9h left' },
        ],
      },
      pk: {
        joined: '2023-06-26',
        performance: 97,
        breached: 0,
        currentTicket: 'KYC-8812',
        currentTicketTitle: 'Document mismatch review',
        lastActive: '5m ago',
        riskNote: 'KYC review and compliance checks.',
        ticketList: [
          { id: 'KYC-8812', title: 'Document mismatch review', sla: '1h left' },
          { id: 'KYC-8809', title: 'PAN validation exception', sla: '4h left' },
          { id: 'KYC-8794', title: 'Address proof follow-up', sla: '14h left' },
        ],
      },
      rj: {
        joined: '2024-04-22',
        performance: 89,
        breached: 2,
        currentTicket: 'CMP-9042',
        currentTicketTitle: 'Interested replies triage',
        lastActive: '14m ago',
        riskNote: 'Campaign reply backlog needs a quicker handoff.',
        ticketList: [
          { id: 'CMP-9042', title: 'Interested replies triage', sla: 'Breached 2h' },
          { id: 'CMP-9001', title: 'Nurture follow-up queue', sla: '7h left' },
          { id: 'CMP-8977', title: 'Unsubscribe cleanup', sla: '15h left' },
        ],
      },
      vp: {
        joined: '2022-11-28',
        performance: 91,
        breached: 3,
        currentTicket: 'VDR-1130',
        currentTicketTitle: 'Vendor onboarding blockers',
        lastActive: '21m ago',
        riskNote: 'Vendor onboarding has the highest breach count.',
        ticketList: [
          { id: 'VDR-1130', title: 'Vendor onboarding blockers', sla: 'Breached 3h' },
          { id: 'VDR-1108', title: 'GST validation', sla: '8h left' },
          { id: 'VDR-1089', title: 'Bank proof chase', sla: '20h left' },
        ],
      },
    };

    function teamLeadRoster() {
      if (!state.teamLead) state.teamLead = { query: '', skill: 'all', status: 'all', from: '', to: '', selectedId: null, members: [] };
      if (!state.teamLead.members || !state.teamLead.members.length) {
        state.teamLead.members = TEAM.map(member => {
          const extra = TEAM_LEAD_EXTRA[member.id] || {};
          const queueId = (member.queues && member.queues[0]) || '';
          const queueName = queueId ? ((QUEUES.find(q => q.id === queueId) || {}).name || queueId) : '—';
          return {
            ...member,
            ...extra,
            currentQueue: queueName,
            originalStatus: member.status,
            pausedStatus: null,
            status: member.status,
          };
        });
      }
      return state.teamLead.members;
    }

    const QUEUES = [
'@,
  1
)

$content = Replace-Once $content @'
    function renderInsights() {
      const fn = state.insightsFn;
      const kpis = byId('insights-kpis');
      const totalToday = BAR_DATA.at(-1).v.reduce((a, b) => a + b, 0);
      kpis.innerHTML = [
        { k: 'Cases handled by agents today', v: totalToday, d: 'Across all 4 functions' },
        { k: 'Team time saved', v: '4h 28m', d: 'Reading, lookup, drafting' },
        { k: 'Draft acceptance', v: '91%', d: 'CSE approved without edits' },
        { k: 'SLA breaches', v: '3', d: 'Down from 11 last week' },
      ].map(x => `<div class="bg-white border border-edge rounded-[12px] p-5">
      <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">${x.k}</div>
      <div class="text-[30px] font-medium tracking-tight mt-2 leading-none">${x.v}</div>
      <div class="text-[11.5px] text-ink-500 mt-1.5">${x.d}</div>
    </div>`).join('');

      const bars = byId('chart-bars');
      const max = Math.max(...BAR_DATA.map(d => d.v.reduce((a, b) => a + b, 0)));
      const idx = { service: 0, sales: 1, marketing: 2, ops: 3 };
      bars.innerHTML = BAR_DATA.map(day => {
        const segs = day.v.map((v, i) => {
          const pct = (v / max) * 100;
          const color = ['#0EA5E9', '#E9902A', '#D14A7B', '#0D9488'][i];
          const dim = (fn !== 'all' && idx[fn] !== i) ? '.25' : '1';
          return `<div style="height:${pct}%;background:${color};opacity:${dim}"></div>`;
        }).join('');
        return `<div class="flex-1 flex flex-col justify-end h-full items-stretch">
      <div class="flex-1 flex flex-col justify-end rounded-sm overflow-hidden">${segs}</div>
      <div class="text-[10px] text-ink-400 text-center mt-1 font-mono">${day.d}</div>
    </div>`;
      }).join('');

      const adoption = byId('insights-adoption');
      const rows = fn === 'all' ? [
        { n: 'Service', v: 84, col: '#0EA5E9' },
        { n: 'Sales', v: 62, col: '#E9902A' },
        { n: 'Marketing', v: 48, col: '#D14A7B' },
        { n: 'Ops', v: 36, col: '#0D9488' },
      ] : [{ n: fn[0].toUpperCase() + fn.slice(1), v: fn === 'service' ? 84 : fn === 'sales' ? 62 : fn === 'marketing' ? 48 : 36, col: fnColor(fn) }];
      adoption.innerHTML = rows.map(r => `
    <div><div class="flex items-center justify-between text-[12px] mb-1"><span class="font-medium">${r.n}</span><span class="text-ink-500 font-mono">${r.v}%</span></div>
    <div class="h-2 rounded-full bg-ink-100 overflow-hidden"><div style="width:${r.v}%;height:100%;background:${r.col}"></div></div></div>
  `).join('');

      const tbody = byId('insights-table');
      const rowsSkill = [...SKILLS].sort((a, b) => (b.savedMin * b.uses) - (a.savedMin * a.uses)).slice(0, 6);
      tbody.innerHTML = rowsSkill.map(s => `<tr class="py-2"><td class="py-2.5"><div class="flex items-center gap-2"><svg class="w-3.5 h-3.5" style="color:${s.color}"><use href="#${s.icon}"/></svg><span class="font-medium">${s.name}</span></div></td><td>${s.uses * 34}</td><td>${s.savedMin} min</td><td>${s.uses}</td><td><span class="font-mono">${s.accept}%</span></td></tr>`).join('');
    }

    function teamLeadDate(iso) {
      if (!iso) return '—';
      return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    }

    const TEAM_LEAD_STATUS_META = {
      available: { label: 'Available', bd: '#BBF7D0', bg: '#ECFDF5', fg: '#065F46' },
      busy: { label: 'Busy', bd: '#FDE68A', bg: '#FFFBEB', fg: '#92400E' },
      acw: { label: 'ACW', bd: '#C7D2FE', bg: '#EEF2FF', fg: '#4338CA' },
      away: { label: 'Away', bd: '#E5E7EB', bg: '#F3F4F6', fg: '#4B5563' },
      inactive: { label: 'Inactive', bd: '#E5E7EB', bg: '#F3F4F6', fg: '#6B7280' },
    };

    function renderTeamLeadPage() {
      const roster = teamLeadRoster();
      const teamState = state.teamLead || {};
      const query = (teamState.query || '').trim().toLowerCase();
      const skill = teamState.skill || 'all';
      const status = teamState.status || 'all';
      const from = teamState.from || '';
      const to = teamState.to || '';
      const total = roster.length;
      const visible = roster.filter(member => {
        const skillText = (member.skills || []).map(s => HUMAN_SKILLS[s] || s).join(' ').toLowerCase();
        const ticketText = (member.ticketList || []).map(t => `${t.id} ${t.title} ${t.sla}`).join(' ').toLowerCase();
        const hay = [member.name, member.lob, member.status, member.joined, member.currentQueue, member.currentTicket, member.currentTicketTitle, skillText, ticketText].join(' ').toLowerCase();
        if (query && !hay.includes(query)) return false;
        if (skill !== 'all' && !(member.skills || []).includes(skill)) return false;
        if (status !== 'all' && member.status !== status) return false;
        if (from && member.joined < from) return false;
        if (to && member.joined > to) return false;
        return true;
      }).sort((a, b) => {
        if ((b.breached || 0) !== (a.breached || 0)) return (b.breached || 0) - (a.breached || 0);
        if ((a.performance || 0) !== (b.performance || 0)) return (a.performance || 0) - (b.performance || 0);
        return (a.joined || '').localeCompare(b.joined || '');
      });

      const openTickets = visible.reduce((sum, member) => sum + ((member.capacity && member.capacity.current) || 0), 0);
      const breached = visible.reduce((sum, member) => sum + (member.breached || 0), 0);
      const avgPerf = visible.length ? Math.round(visible.reduce((sum, member) => sum + (member.performance || 0), 0) / visible.length) : 0;
      const atRisk = visible.filter(member => member.status === 'inactive' || (member.breached || 0) > 0 || (member.performance || 0) < 92).length;

      const kpiHost = byId('team-kpis');
      if (kpiHost) {
        kpiHost.innerHTML = [
          { k: 'Agents shown', v: visible.length, d: `${total} total rostered` },
          { k: 'Open tickets', v: openTickets, d: 'Across the filtered roster' },
          { k: 'Breached items', v: breached, d: 'Needs the fastest follow-up' },
          { k: 'Avg performance', v: `${avgPerf}%`, d: 'Filtered average' },
          { k: 'At risk', v: atRisk, d: 'Inactive, breached, or low performance' },
        ].map(x => `<div class="bg-white border border-edge rounded-[12px] p-4 shadow-soft"><div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">${x.k}</div><div class="text-[28px] font-medium tracking-tight mt-2 leading-none">${x.v}</div><div class="text-[11.5px] text-ink-500 mt-1.5">${x.d}</div></div>`).join('');
      }

      const searchEl = byId('team-search'); if (searchEl) searchEl.value = teamState.query || '';
      const fromEl = byId('team-from'); if (fromEl) fromEl.value = teamState.from || '';
      const toEl = byId('team-to'); if (toEl) toEl.value = teamState.to || '';
      const statusEl = byId('team-status'); if (statusEl) statusEl.value = teamState.status || 'all';
      const countEl = byId('team-result-count'); if (countEl) countEl.textContent = `${visible.length} of ${total} agents`;
      const sideCount = byId('side-team-count'); if (sideCount) sideCount.textContent = String(total);

      const skillHost = byId('team-skill-pills');
      if (skillHost) {
        const skillIds = ['all', ...Array.from(new Set(roster.flatMap(member => member.skills || [])))];
        skillHost.innerHTML = skillIds.map(skillId => {
          const active = skillId === skill;
          const label = skillId === 'all' ? 'All skills' : (HUMAN_SKILLS[skillId] || skillId);
          return `<button type="button" class="chip ${active ? 'bg-ink-900 text-white border-ink-900' : 'border-edge bg-white text-ink-600'}" data-team-skill-pill="${skillId}">${label}</button>`;
        }).join('');
      }

      const body = byId('team-table-body');
      if (!body) return;
      if (!visible.length) {
        body.innerHTML = `
          <tr>
            <td colspan="11" class="px-5 py-10 text-center text-[12.5px] text-ink-500">
              No agents match these filters. <button id="team-empty-reset" class="text-brand-700 font-medium">Reset the filters</button>
            </td>
          </tr>`;
        byId('team-empty-reset')?.addEventListener('click', () => {
          state.teamLead.query = '';
          state.teamLead.skill = 'all';
          state.teamLead.status = 'all';
          state.teamLead.from = '';
          state.teamLead.to = '';
          renderTeamLeadPage();
        });
        return;
      }

      body.innerHTML = visible.map(member => {
        const statusMeta = TEAM_LEAD_STATUS_META[member.status] || TEAM_LEAD_STATUS_META.available;
        const fnCol = fnColor(member.lob);
        const fnBgColor = fnBg(member.lob);
        const skillChips = (member.skills || []).slice(0, 3).map(skillId => {
          const label = HUMAN_SKILLS[skillId] || skillId;
          return `<span class="chip" style="border-color:#E7E5E4;background:#FAFAF7;color:#374151;padding:1.5px 6px;font-size:10px">${label}</span>`;
        }).join('');
        const extraSkills = (member.skills || []).length > 3 ? `<span class="text-[10px] text-ink-500">+${member.skills.length - 3}</span>` : '';
        const currentLoad = (member.capacity && member.capacity.current) || 0;
        const maxLoad = (member.capacity && member.capacity.max) || 0;
        const openPct = maxLoad ? Math.max(8, Math.min(100, Math.round((currentLoad / maxLoad) * 100))) : 0;
        const perfPct = Math.max(0, Math.min(100, member.performance || 0));
        return `
          <tr class="${member.status === 'inactive' ? 'bg-ink-50/70 opacity-80' : 'hover:bg-ink-50'}">
            <td class="px-5 py-4 align-top">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0" style="background:${member.bg};color:${member.color}">${member.initials}</div>
                <div class="min-w-0">
                  <div class="text-[13px] font-medium text-ink-900 truncate">${member.name}</div>
                  <div class="text-[11px] text-ink-500 truncate">${member.currentQueue || 'Queue pending'}</div>
                </div>
              </div>
            </td>
            <td class="px-4 py-4 align-top">
              <span class="chip" style="border-color:${fnCol}33;background:${fnBgColor};color:${fnCol};padding:1px 7px;font-size:10.5px">${member.lob[0].toUpperCase() + member.lob.slice(1)}</span>
            </td>
            <td class="px-4 py-4 align-top">
              <span class="chip" style="border-color:${statusMeta.bd};background:${statusMeta.bg};color:${statusMeta.fg};padding:1px 7px;font-size:10.5px">${statusMeta.label}</span>
            </td>
            <td class="px-4 py-4 align-top text-[12px] text-ink-700">${teamLeadDate(member.joined)}</td>
            <td class="px-4 py-4 align-top">
              <div class="flex items-center gap-1.5 flex-wrap max-w-[240px]">${skillChips}${extraSkills}</div>
            </td>
            <td class="px-4 py-4 align-top">
              <div class="text-[12.5px] font-medium text-ink-900">${member.currentTicket || '—'}</div>
              <div class="text-[11px] text-ink-500 mt-0.5 max-w-[220px] leading-snug">${member.currentTicketTitle || 'No active ticket'}</div>
              <div class="text-[10.5px] text-ink-500 mt-1">${member.currentQueue || 'Queue pending'}</div>
            </td>
            <td class="px-4 py-4 align-top">
              <div class="text-[12px] font-medium text-ink-900">${currentLoad}/${maxLoad}</div>
              <div class="mt-1 h-1.5 w-20 rounded-full bg-ink-100 overflow-hidden"><div class="h-full rounded-full" style="width:${openPct}%;background:${fnCol}"></div></div>
            </td>
            <td class="px-4 py-4 align-top">
              <span class="${(member.breached || 0) > 0 ? 'text-red-700 font-semibold' : 'text-ink-700'}">${member.breached || 0}</span>
            </td>
            <td class="px-4 py-4 align-top">
              <div class="text-[12px] font-medium text-ink-900">${perfPct}%</div>
              <div class="mt-1 h-1.5 w-20 rounded-full bg-ink-100 overflow-hidden"><div class="h-full rounded-full" style="width:${perfPct}%;background:${perfPct >= 92 ? '#0F766E' : perfPct >= 85 ? '#D97706' : '#B91C1C'}"></div></div>
            </td>
            <td class="px-4 py-4 align-top text-[12px] text-ink-700">${member.lastActive || '—'}</td>
            <td class="px-5 py-4 align-top text-right">
              <div class="flex items-center justify-end gap-2">
                <button type="button" class="h-8 px-2.5 rounded-md border border-edge text-[12px] text-ink-700 hover:border-ink-300 flex items-center gap-1.5" data-team-action="insight" data-team-id="${member.id}">
                  <svg class="w-3.5 h-3.5 text-ink-500"><use href="#icon-insights"/></svg>
                  Full insight
                </button>
                <button type="button" class="h-8 px-2.5 rounded-md ${member.status === 'inactive' ? 'bg-brand-700 text-white' : 'border border-edge text-ink-700 hover:border-ink-300'}" data-team-action="toggle" data-team-id="${member.id}">
                  ${member.status === 'inactive' ? 'Reactivate' : 'Deactivate'}
                </button>
              </div>
            </td>
          </tr>`;
      }).join('');
    }

    function openTeamInsightModal(id) {
      const member = teamLeadRoster().find(p => p.id === id);
      if (!member) return;
      state.teamLead.selectedId = id;
      const statusMeta = TEAM_LEAD_STATUS_META[member.status] || TEAM_LEAD_STATUS_META.available;
      const perfPct = Math.max(0, Math.min(100, member.performance || 0));
      const openCount = (member.capacity && member.capacity.current) || 0;
      const maxCount = (member.capacity && member.capacity.max) || 0;
      const ticketList = (member.ticketList || []).map(ticket => `
        <div class="rounded-[10px] border border-edge bg-white p-3 flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="text-[12.5px] font-medium text-ink-900">${ticket.id}</div>
            <div class="text-[11.5px] text-ink-600 mt-0.5 leading-snug">${ticket.title}</div>
          </div>
          <span class="chip" style="border-color:#E7E5E4;background:#FAFAF7;color:#6B7280;padding:1px 7px;font-size:10.5px">${ticket.sla}</span>
        </div>`).join('');
      const skillChips = (member.skills || []).map(skillId => `<span class="chip" style="border-color:#E7E5E4;background:#FAFAF7;color:#374151;padding:1.5px 7px;font-size:10.5px">${HUMAN_SKILLS[skillId] || skillId}</span>`).join('');
      byId('team-insight-kicker').textContent = 'Full insight';
      byId('team-insight-title').textContent = member.name;
      byId('team-insight-subtitle').textContent = `${member.lob[0].toUpperCase() + member.lob.slice(1)} · ${statusMeta.label} · Joined ${teamLeadDate(member.joined)}`;
      byId('team-insight-meta').textContent = `${member.currentQueue || 'Queue pending'} · ${openCount}/${maxCount} open · ${member.lastActive || 'recent'}`;
      byId('team-insight-toggle').textContent = member.status === 'inactive' ? 'Reactivate' : 'Deactivate';
      byId('team-insight-toggle').className = member.status === 'inactive'
        ? 'h-9 px-3.5 rounded-md bg-brand-700 text-white text-[13px] font-medium'
        : 'h-9 px-3.5 rounded-md border border-edge text-[13px] text-ink-700 hover:border-ink-300';
      byId('team-insight-body').innerHTML = `
        <div class="grid grid-cols-12 gap-4">
          <div class="col-span-7 space-y-4">
            <div class="grid grid-cols-4 gap-3">
              <div class="rounded-[10px] border border-edge bg-paper p-3">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">Joined</div>
                <div class="text-[16px] font-medium mt-1">${teamLeadDate(member.joined)}</div>
              </div>
              <div class="rounded-[10px] border border-edge bg-paper p-3">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">Open</div>
                <div class="text-[16px] font-medium mt-1">${openCount}/${maxCount}</div>
              </div>
              <div class="rounded-[10px] border border-edge bg-paper p-3">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">Breached</div>
                <div class="text-[16px] font-medium mt-1 ${member.breached ? 'text-red-700' : ''}">${member.breached || 0}</div>
              </div>
              <div class="rounded-[10px] border border-edge bg-paper p-3">
                <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">Performance</div>
                <div class="text-[16px] font-medium mt-1">${perfPct}%</div>
              </div>
            </div>
            <div class="bg-white border border-edge rounded-[12px] p-4">
              <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-3">Current tickets</div>
              <div class="space-y-2">${ticketList || '<div class="text-[12.5px] text-ink-500">No open tickets.</div>'}</div>
            </div>
          </div>
          <div class="col-span-5 space-y-4">
            <div class="bg-white border border-edge rounded-[12px] p-4">
              <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-3">Skills</div>
              <div class="flex flex-wrap gap-1.5">${skillChips}</div>
            </div>
            <div class="bg-white border border-edge rounded-[12px] p-4">
              <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-3">Queue and risk</div>
              <div class="text-[12.5px] text-ink-700 leading-relaxed">${member.currentQueue || 'Queue pending'}</div>
              <div class="mt-2 text-[12.5px] text-ink-600 leading-relaxed">${member.riskNote || 'No additional notes yet.'}</div>
            </div>
            <div class="bg-white border border-edge rounded-[12px] p-4">
              <div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium mb-3">Last active</div>
              <div class="text-[12.5px] text-ink-700">${member.lastActive || '—'}</div>
              <div class="mt-2 text-[11.5px] text-ink-500">Deactivate to pause routing without removing the record.</div>
            </div>
          </div>
        </div>`;
      byId('team-insight-wrap').classList.add('open');
    }

    function closeTeamInsightModal() {
      state.teamLead.selectedId = null;
      byId('team-insight-wrap')?.classList.remove('open');
    }

    function toggleTeamMemberState(id) {
      const member = teamLeadRoster().find(p => p.id === id);
      if (!member) return;
      if (member.status === 'inactive') {
        member.status = member.pausedStatus || member.originalStatus || 'available';
        member.pausedStatus = null;
        toast(`<b>${member.name}</b> reactivated on the roster.`, 'ok', 2600);
      } else {
        member.pausedStatus = member.status;
        member.status = 'inactive';
        toast(`<b>${member.name}</b> deactivated from the roster.`, 'warn', 2600);
      }
      renderTeamLeadPage();
      if (state.teamLead?.selectedId === id && byId('team-insight-wrap')?.classList.contains('open')) openTeamInsightModal(id);
    }

    /* ================================================================= */
    /*  CO-PILOT                                                           */
'@ 'renderTeamLeadPage'

$content = Replace-Once $content @'
      const views = ['home', 'work', 'agents', 'skills', 'flows', 'studio', 'insights'];
      const viewLabels = { home: 'Home', work: 'Work', agents: 'Agents', skills: 'Skills', flows: 'Workflow templates', studio: 'Studio', insights: 'Insights' };
'@ @'
      const views = ['home', 'work', 'team', 'agents', 'skills', 'flows', 'studio', 'insights'];
      const viewLabels = { home: 'Home', work: 'Work', team: 'Team lead', agents: 'Agents', skills: 'Skills', flows: 'Workflow templates', studio: 'Studio', insights: 'Insights' };
'@ 'palette views'

$content = Replace-Once $content @'
      // insights filter
      $$('#insights-filter button').forEach(b => b.addEventListener('click', () => {
        state.insightsFn = b.dataset.fn;
        $$('#insights-filter button').forEach(x => { x.classList.remove('bg-ink-900', 'text-white', 'border-ink-900'); x.classList.add('border-edge', 'bg-white', 'text-ink-600'); });
        b.classList.add('bg-ink-900', 'text-white', 'border-ink-900'); b.classList.remove('border-edge', 'bg-white', 'text-ink-600');
        renderInsights();
      }));
      // agent run test
'@ @'
      // insights filter
      $$('#insights-filter button').forEach(b => b.addEventListener('click', () => {
        state.insightsFn = b.dataset.fn;
        $$('#insights-filter button').forEach(x => { x.classList.remove('bg-ink-900', 'text-white', 'border-ink-900'); x.classList.add('border-edge', 'bg-white', 'text-ink-600'); });
        b.classList.add('bg-ink-900', 'text-white', 'border-ink-900'); b.classList.remove('border-edge', 'bg-white', 'text-ink-600');
        renderInsights();
      }));

      const teamView = byId('team-view');
      teamView?.addEventListener('input', e => {
        const target = e.target;
        if (target.id === 'team-search') { state.teamLead.query = target.value; renderTeamLeadPage(); }
        if (target.id === 'team-from') { state.teamLead.from = target.value; renderTeamLeadPage(); }
        if (target.id === 'team-to') { state.teamLead.to = target.value; renderTeamLeadPage(); }
      });
      teamView?.addEventListener('change', e => {
        const target = e.target;
        if (target.id === 'team-status') { state.teamLead.status = target.value; renderTeamLeadPage(); }
      });
      teamView?.addEventListener('click', e => {
        const pill = e.target.closest('[data-team-skill-pill]');
        if (pill) {
          state.teamLead.skill = pill.dataset.teamSkillPill;
          renderTeamLeadPage();
          return;
        }
        const reset = e.target.closest('#team-reset');
        if (reset) {
          state.teamLead.query = '';
          state.teamLead.skill = 'all';
          state.teamLead.status = 'all';
          state.teamLead.from = '';
          state.teamLead.to = '';
          renderTeamLeadPage();
          byId('team-search')?.focus();
          return;
        }
        const action = e.target.closest('[data-team-action]');
        if (!action) return;
        const id = action.dataset.teamId;
        if (action.dataset.teamAction === 'insight') openTeamInsightModal(id);
        if (action.dataset.teamAction === 'toggle') toggleTeamMemberState(id);
      });
      // team insight modal
      byId('btn-close-team-insight')?.addEventListener('click', closeTeamInsightModal);
      byId('team-insight-close')?.addEventListener('click', closeTeamInsightModal);
      byId('team-insight-bg')?.addEventListener('click', closeTeamInsightModal);
      byId('team-insight-toggle')?.addEventListener('click', () => {
        const id = state.teamLead?.selectedId;
        if (id) toggleTeamMemberState(id);
      });
      // agent run test
'@ 'wireGlobals team listeners'

$content = Replace-Once $content @'
      renderInsights();
      wireStudio();
'@ @'
      renderInsights();
      renderTeamLeadPage();
      wireStudio();
'@ 'init render team'

[System.IO.File]::WriteAllText($path, $content, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "Updated $path"
