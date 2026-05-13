$path = 'C:\Users\ADMIN\Downloads\index.html'
$content = [System.IO.File]::ReadAllText($path)

function Replace-First {
  param(
    [string]$Text,
    [string]$Pattern,
    [string]$Replacement,
    [string]$Label
  )
  if (-not [regex]::IsMatch($Text, $Pattern)) {
    throw "Missing replacement target: $Label"
  }
  return [regex]::Replace($Text, $Pattern, $Replacement, 1)
}

# Remove the stray standalone identifier that was left behind during a bad insertion.
$content = [regex]::Replace($content, '(?m)^\s*renderTeamLeadPage\s*$', '')

# Clean the duplicated comment that was introduced in wireGlobals.
$content = $content.Replace('// agent run test// agent run test', '// agent run test')

# Remove the duplicated insights filter listener, keeping the first copy.
$content = [regex]::Replace(
  $content,
  "(?s)\r?\n\s*// insights filter\r?\n      \$\$\('#insights-filter button'\)\.forEach\(b => b\.addEventListener\('click', \(\) => \{\r?\n        state\.insightsFn = b\.dataset\.fn;\r?\n        \$\$\('#insights-filter button'\)\.forEach\(x => \{ x\.classList\.remove\('bg-ink-900', 'text-white', 'border-ink-900'\); x\.classList\.add\('border-edge', 'bg-white', 'text-ink-600'\); \}\);\r?\n        b\.classList\.add\('bg-ink-900', 'text-white', 'border-ink-900'\); b\.classList\.remove\('border-edge', 'bg-white', 'text-ink-600'\);\r?\n        renderInsights\(\);\r?\n      \}\)\);",
  '',
  1
)

# Normalize a corrupted queue fallback label left by the previous write pass.
$content = [regex]::Replace(
  $content,
  "(?m)^\s*const queueName = .*?;$",
  "          const queueName = queueId ? ((QUEUES.find(q => q.id === queueId) || {}).name || queueId) : 'Queue pending';",
  1
)

# Replace the malformed queue block with the Team Lead helpers and the queue registry.
$queueBlockPattern = '(?s)    const QUEUES = \[\s*    const QUEUES = \[.*?\r?\n    \];'
$queueBlockReplacement = @'
    function teamLeadDate(iso) {
      if (!iso) return '-';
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
              <div class="text-[12.5px] font-medium text-ink-900">${member.currentTicket || '-'}</div>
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
            <td class="px-4 py-4 align-top text-[12px] text-ink-700">${member.lastActive || '-'}</td>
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
      byId('team-insight-subtitle').textContent = `${member.lob[0].toUpperCase() + member.lob.slice(1)} - ${statusMeta.label} - Joined ${teamLeadDate(member.joined)}`;
      byId('team-insight-meta').textContent = `${member.currentQueue || 'Queue pending'} - ${openCount}/${maxCount} open - ${member.lastActive || 'recent'}`;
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
              <div class="text-[12.5px] text-ink-700">${member.lastActive || '-'}</div>
              <div class="mt-2 text-[11.5px] text-ink-500">Deactivate to pause routing without removing the record.</div>
            </div>
          </div>
        </div>`;
      byId('team-insight-wrap')?.classList.add('open');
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

    const QUEUES = [
      { id: 'q-complaints-l1', lob: 'service', name: 'Complaints - L1', unassigned: 23, avgWait: '18m', slaTarget: '4h', requiredSkills: ['hi', 'deescalation', 'dividend-ops', 'compliance'] },
      { id: 'q-requests', lob: 'service', name: 'Requests - general', unassigned: 41, avgWait: '6m', slaTarget: '24h', requiredSkills: ['hi', 'en'] },
      { id: 'q-kyc-l2', lob: 'service', name: 'KYC - L2', unassigned: 7, avgWait: '1h 12m', slaTarget: '48h', requiredSkills: ['kyc-l2', 'pan', 'compliance'] },
      { id: 'q-mm-leads', lob: 'sales', name: 'Mid-market leads', unassigned: 11, avgWait: '24m', slaTarget: '4h', requiredSkills: ['en', 'mm-sales', 'demo-pro'] },
      { id: 'q-campaign-replies', lob: 'marketing', name: 'Campaign replies', unassigned: 14, avgWait: '42m', slaTarget: '24h', requiredSkills: ['en', 'nurture', 'mm-sales'] },
      { id: 'q-vendor', lob: 'ops', name: 'Vendor onboarding', unassigned: 4, avgWait: '3h', slaTarget: '72h', requiredSkills: ['en', 'kyc-l2', 'compliance'] },
    ];
'@

$content = [regex]::Replace($content, $queueBlockPattern, $queueBlockReplacement, 1)

[System.IO.File]::WriteAllText($path, $content, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "Updated $path"
