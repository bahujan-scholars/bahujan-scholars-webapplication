$path = 'C:\Users\ADMIN\Downloads\index.html'
$content = [System.IO.File]::ReadAllText($path)

function Replace-LiteralOnce {
  param(
    [string]$Text,
    [string]$Pattern,
    [string]$Replacement,
    [string]$Label
  )
  $index = $Text.IndexOf($Pattern, [System.StringComparison]::Ordinal)
  if ($index -lt 0) {
    throw "Missing replacement target: $Label"
  }
  return $Text.Substring(0, $index) + $Replacement + $Text.Substring($index + $Pattern.Length)
}

function Replace-RegexOnce {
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

$homeSection = @'
        <!-- ==================== HOME ==================== -->
        <section data-view="home" class="px-10 py-10">
          <div class="flex items-end justify-between gap-4 mb-6">
            <div class="min-w-0">
              <div class="flex items-center gap-2 mb-3 flex-wrap">
                <span id="home-greeting-chip" class="chip" style="border-color:#CCFBF1;background:#F0FDFA;color:#0F766E">
                  <span class="w-1.5 h-1.5 rounded-full bg-brand-600"></span>Good morning, Sneha
                </span>
                <span id="home-status-chip" class="chip" style="border-color:#E7E5E4;background:#FFFFFF;color:#6B7280">
                  Available - 3 / 6 in flight
                </span>
                <span id="home-role-chip" class="chip" style="border-color:#E7E5E4;background:#FFFFFF;color:#374151">
                  Service - 6 skills
                </span>
              </div>
              <h1 id="home-hero-title" class="text-[28px] font-medium tracking-tight max-w-[780px]">
                Your queue, your next action, and the replies waiting on you.
              </h1>
              <p id="home-hero-copy" class="text-[13.5px] text-ink-500 mt-2 max-w-[760px] leading-relaxed">
                Start with the next eligible pickup, then clear the cases already assigned to you before they turn into a backlog.
              </p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button data-nav-go="work" class="h-9 px-3.5 rounded-md border border-edge text-[13px] text-ink-700 hover:border-ink-300 flex items-center gap-2">
                <svg class="w-3.5 h-3.5 text-ink-500"><use href="#icon-inbox" /></svg>
                Open My Work
              </button>
              <button id="home-pick-next" type="button" class="h-9 px-3.5 rounded-md bg-ink-900 text-white text-[13px] font-medium flex items-center gap-2">
                <svg class="w-3.5 h-3.5 text-ai-500"><use href="#icon-bolt" /></svg>
                Pick next
              </button>
            </div>
          </div>

          <div class="grid grid-cols-4 gap-4 mb-6" id="home-kpis"></div>

          <div class="grid grid-cols-12 gap-6 mb-6">
            <div class="col-span-8 bg-white border border-edge rounded-[12px] overflow-hidden">
              <div class="px-5 py-3.5 edge-b flex items-center justify-between gap-4">
                <div>
                  <div class="text-[13px] font-medium">My work</div>
                  <div class="text-[11.5px] text-ink-500 mt-0.5">Assigned cases waiting on your next action.</div>
                </div>
                <div class="text-[11.5px] text-ink-500" id="home-work-count"></div>
              </div>
              <div class="divide-y divide-edge" id="home-work-list"></div>
            </div>

            <div class="col-span-4 space-y-4">
              <div class="bg-ink-900 text-white rounded-[12px] p-5 relative overflow-hidden">
                <div class="flex items-center gap-2 mb-3">
                  <svg class="w-4 h-4 text-ai-500"><use href="#icon-bolt" /></svg>
                  <div class="text-[11.5px] uppercase tracking-[0.08em] font-medium text-ai-100">Next up</div>
                </div>
                <div id="home-next-title" class="text-[14.5px] leading-relaxed font-medium">No eligible tickets right now</div>
                <div id="home-next-meta" class="text-[11.5px] text-ink-300 mt-2 leading-relaxed">Queue and skill preview will appear here.</div>
                <div id="home-next-count" class="text-[11.5px] text-ink-400 mt-1 italic">*May change in real-time</div>
              </div>

              <div class="bg-white border border-edge rounded-[12px] p-5">
                <div class="flex items-center gap-2 mb-3">
                  <svg class="w-4 h-4 text-brand-700"><use href="#icon-flow" /></svg>
                  <div class="text-[13px] font-medium">Queues you own</div>
                </div>
                <div class="space-y-2" id="home-queue-list"></div>
              </div>

              <div class="bg-white border border-edge rounded-[12px] p-5">
                <div class="flex items-center gap-2 mb-3">
                  <svg class="w-4 h-4 text-ai-600"><use href="#icon-skills" /></svg>
                  <div class="text-[13px] font-medium">Skills in play</div>
                </div>
                <div id="home-skill-chips" class="flex flex-wrap gap-1.5"></div>
                <div class="dash my-3"></div>
                <div id="home-guardrails" class="space-y-2 text-[12.5px] text-ink-700"></div>
                <button id="btn-guardrails" class="mt-3 h-8 px-3 rounded-md border border-edge text-[12px] text-ink-700 hover:border-ink-300">Review guardrails</button>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-12 gap-6">
            <div class="col-span-7 bg-white border border-edge rounded-[12px] overflow-hidden">
              <div class="px-5 py-3.5 edge-b flex items-center justify-between gap-4">
                <div>
                  <div class="text-[13px] font-medium">Recent activity</div>
                  <div class="text-[11.5px] text-ink-500 mt-0.5">What moved, what needs review, and where to look next.</div>
                </div>
              </div>
              <div class="divide-y divide-edge" id="home-activity"></div>
            </div>

            <div class="col-span-5 bg-white border border-edge rounded-[12px] overflow-hidden">
              <div class="px-5 py-3.5 edge-b flex items-center justify-between gap-4">
                <div>
                  <div class="text-[13px] font-medium">Quick focus</div>
                  <div class="text-[11.5px] text-ink-500 mt-0.5">The next case, at a glance.</div>
                </div>
              </div>
              <div class="px-5 py-4 space-y-3">
                <div id="home-focus-line" class="text-[13px] font-medium text-ink-900 leading-relaxed">Waiting for the next eligible case.</div>
                <div id="home-focus-sub" class="text-[11.5px] text-ink-500 leading-relaxed">Queue preview will update as your status or capacity changes.</div>
                <div class="rounded-[10px] border border-edge bg-paper p-3 text-[12px] text-ink-700 leading-relaxed">
                  Stay on the cases already assigned to you, then pull from the queue when your status is available.
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- ==================== MY WORK & QUEUE ==================== -->
'@

$renderHomePage = @'
    function renderHomePage() {
      const p = state.me || {};
      const statusMeta = STATUS_META[p.status] || STATUS_META.available;
      const cap = p.capacity || { current: 0, max: 0 };
      const canPull = p.status === 'available' && cap.current < cap.max;
      const preview = pickupPreviewForMe();
      const myCases = CASES
        .filter(c => c.assignee === state.userId && c.draft.status !== 'sent')
        .sort((a, b) => {
          const aBreached = /Breached/i.test(a.sla) ? 1 : 0;
          const bBreached = /Breached/i.test(b.sla) ? 1 : 0;
          if (aBreached !== bBreached) return bBreached - aBreached;
          return parseOpenedAtForFifo(a.openedAt) - parseOpenedAtForFifo(b.openedAt);
        });

      const readyToSend = myCases.filter(c => c.draft.status === 'pending').length;
      const breached = myCases.filter(c => /Breached/i.test(c.sla)).length;
      const openCount = myCases.length;
      const skillCount = (p.skills || []).length;
      const queueRows = (p.queues || []).map(id => QUEUES.find(q => q.id === id)).filter(Boolean);

      const greetingChip = byId('home-greeting-chip');
      const statusChip = byId('home-status-chip');
      const roleChip = byId('home-role-chip');
      const titleEl = byId('home-hero-title');
      const copyEl = byId('home-hero-copy');
      const pickBtn = byId('home-pick-next');
      const nextTitle = byId('home-next-title');
      const nextMeta = byId('home-next-meta');
      const nextCount = byId('home-next-count');
      const kpiHost = byId('home-kpis');
      const workCount = byId('home-work-count');
      const workHost = byId('home-work-list');
      const queueHost = byId('home-queue-list');
      const skillHost = byId('home-skill-chips');
      const guardrailsHost = byId('home-guardrails');
      const activityHost = byId('home-activity');
      const focusLine = byId('home-focus-line');
      const focusSub = byId('home-focus-sub');

      if (greetingChip) {
        greetingChip.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-brand-600"></span>${getGreeting(p.name || 'there')}`;
      }
      if (statusChip) {
        const tone = {
          available: 'border-brand-100 bg-brand-50 text-brand-800',
          busy: 'border-ai-100 bg-ai-50 text-ai-800',
          acw: 'border-indigo-200 bg-indigo-50 text-indigo-800',
          away: 'border-ink-200 bg-ink-50 text-ink-700',
          inactive: 'border-ink-200 bg-ink-50 text-ink-700',
        }[p.status] || 'border-edge bg-white text-ink-700';
        statusChip.className = `chip ${tone}`;
        statusChip.textContent = `${statusMeta.label} - ${cap.current}/${cap.max} in flight`;
      }
      if (roleChip) {
        roleChip.textContent = `${(p.lob || 'Team').replace(/^./, ch => ch.toUpperCase())} - ${skillCount} skills`;
      }
      if (titleEl) {
        titleEl.textContent = openCount
          ? `You have ${openCount} case${openCount === 1 ? '' : 's'} in flight.`
          : 'Your desk is clear right now.';
      }
      if (copyEl) {
        copyEl.textContent = preview
          ? `Start with ${preview.queue.name}, then clear the cases already assigned to you before they stack up.`
          : 'No eligible pickup is available right now. Stay on the assigned cases and keep the queue moving.';
      }
      if (pickBtn) {
        const label = preview ? `Pick next (${preview.skillLabel})` : 'Pick next';
        pickBtn.innerHTML = `<svg class="w-3.5 h-3.5 text-ai-500"><use href="#icon-bolt" /></svg>${label}`;
        pickBtn.disabled = !canPull || !preview;
        pickBtn.title = !canPull
          ? (p.status !== 'available'
              ? `Status is "${statusMeta.label}" - router skipping you`
              : `You're at ${cap.current}/${cap.max} capacity`)
          : 'Pick the next eligible ticket';
      }
      if (kpiHost) {
        kpiHost.innerHTML = [
          { k: 'In flight', v: openCount, d: 'Assigned right now' },
          { k: 'Ready to send', v: readyToSend, d: 'Waiting on your approval' },
          { k: 'Breached', v: breached, d: 'Needs attention first' },
          { k: 'Capacity', v: `${cap.current}/${cap.max}`, d: statusMeta.label },
        ].map(x => `<div class="bg-white border border-edge rounded-[12px] p-4 shadow-soft"><div class="text-[10.5px] uppercase tracking-[0.08em] text-ink-500 font-medium">${x.k}</div><div class="text-[28px] font-medium tracking-tight mt-2 leading-none">${x.v}</div><div class="text-[11.5px] text-ink-500 mt-1.5">${x.d}</div></div>`).join('');
      }
      if (workCount) {
        workCount.textContent = `${openCount} case${openCount === 1 ? '' : 's'} open`;
      }
      if (workHost) {
        workHost.innerHTML = myCases.length ? myCases.map(c => {
          const catColor = c.category === 'Complaint' ? { bd: '#FEE2E2', bg: '#FEF2F2', fg: '#B91C1C' }
            : c.category === 'Request' ? { bd: '#E0F2FE', bg: '#F0F9FF', fg: '#0369A1' }
              : c.category === 'MQL' ? { bd: '#FEF3C7', bg: '#FFFBEB', fg: '#92400E' }
                : c.category === 'Interested' ? { bd: '#FCE7F0', bg: '#FDF2F8', fg: '#9D174C' }
                  : { bd: '#E7E5E4', bg: '#FAFAF7', fg: '#6B7280' };
          const skills = (c.skillsUsed || []).slice(0, 3).map(u => {
            const s = skillById(u.id);
            return `<span class="chip" style="border-color:#E7E5E4;background:#FAFAF7;color:#374151;padding:1.5px 6px;font-size:10px">${s ? s.name : u.id}</span>`;
          }).join('');
          const stepLabel = c.workflow.steps[c.workflow.currentStep - 1] || 'In progress';
          return `
            <div class="flex items-start justify-between gap-4 px-5 py-4">
              <div class="min-w-0">
                <div class="flex items-center gap-2 flex-wrap mb-1">
                  <span class="font-mono text-[11px] text-ink-500">${c.id}</span>
                  <span class="chip" style="border-color:${catColor.bd};background:${catColor.bg};color:${catColor.fg};padding:1px 7px;font-size:10.5px">${c.category}</span>
                  <span class="chip" style="border-color:${/Breached/i.test(c.sla) ? '#FECACA' : '#E7E5E4'};background:${/Breached/i.test(c.sla) ? '#FEF2F2' : '#FAFAF7'};color:${/Breached/i.test(c.sla) ? '#B91C1C' : '#6B7280'};padding:1px 7px;font-size:10.5px">${c.sla}</span>
                </div>
                <div class="text-[13px] font-medium text-ink-900 leading-snug">${c.title}</div>
                <div class="text-[11.5px] text-ink-500 mt-1">${c.who} - ${c.account}</div>
                <div class="mt-2 flex flex-wrap gap-1.5">${skills}</div>
              </div>
              <div class="shrink-0 flex flex-col items-end gap-2">
                <button data-open-case="${c.id}" class="h-8 px-2.5 rounded-md border border-edge text-[12px] text-ink-700 hover:border-ink-300 flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5 text-ink-500"><use href="#icon-chevron" /></svg>
                  Open
                </button>
                <div class="text-[10.5px] text-ink-500">${stepLabel}</div>
              </div>
            </div>`;
        }).join('') : `
          <div class="px-5 py-8 text-[12.5px] text-ink-500">
            No cases are assigned to you right now. Pick the next eligible ticket from the queue when you are ready.
          </div>`;
      }
      if (nextTitle) {
        if (canPull && preview) {
          nextTitle.textContent = `${preview.case.category} - Skill: ${preview.skillLabel} - ${preview.case.sla}`;
        } else if (preview) {
          nextTitle.textContent = 'No eligible tickets right now';
        } else {
          nextTitle.textContent = 'No eligible tickets right now';
        }
      }
      if (nextMeta) {
        nextMeta.textContent = (canPull && preview)
          ? `${preview.queue.name} - ${preview.count} tickets available`
          : preview ? 'Hold changes can shift the next pickup preview at any time.' : 'Nothing matches your current skill and queue set.';
      }
      if (nextCount) {
        nextCount.textContent = '*May change in real-time';
      }
      if (queueHost) {
        queueHost.innerHTML = queueRows.length ? queueRows.map(q => `
          <div class="flex items-center justify-between gap-3 py-2" title="${q.slaTarget} target - ${q.avgWait} average wait">
            <div class="min-w-0 flex items-center gap-2">
              <span class="w-2 h-2 rounded-full shrink-0" style="background:${fnColor(q.lob)}"></span>
              <div class="min-w-0">
                <div class="text-[12.5px] font-medium text-ink-900 truncate">${q.name}</div>
                <div class="text-[11px] text-ink-500">${q.slaTarget} target - ${q.avgWait} avg wait</div>
              </div>
            </div>
            <div class="text-right shrink-0">
              <div class="text-[12px] font-medium text-ink-900">${q.unassigned}</div>
              <div class="text-[10.5px] text-ink-500">tickets</div>
            </div>
          </div>`).join('') : '<div class="text-[12.5px] text-ink-500">No queues assigned.</div>';
      }
      if (skillHost) {
        skillHost.innerHTML = (p.skills || []).map(skillId => {
          const label = HUMAN_SKILLS[skillId] || skillId;
          const meta = SKILLS.find(s => s.id === skillId);
          return `<span class="chip" style="border-color:${meta ? meta.color + '33' : '#E7E5E4'};background:${meta ? meta.color + '11' : '#FAFAF7'};color:${meta ? meta.color : '#374151'};padding:1.5px 7px;font-size:10.5px">${label}</span>`;
        }).join('');
      }
      if (guardrailsHost) {
        guardrailsHost.innerHTML = [
          `Status: ${statusMeta.label} - ${cap.current}/${cap.max} in flight`,
          readyToSend ? `${readyToSend} draft${readyToSend === 1 ? '' : 's'} waiting on you` : 'No drafts are waiting on your approval',
          preview ? `Next eligible: ${preview.queue.name} - ${preview.skillLabel}` : 'No eligible pickup right now',
        ].map(line => `<div class="flex items-start gap-2"><span class="text-brand-700 mt-[1px]">•</span><span>${line}</span></div>`).join('');
      }
      if (activityHost) {
        activityHost.innerHTML = myCases.length ? myCases.slice(0, 4).map(c => {
          const note = (c.skillsUsed && c.skillsUsed[0] && c.skillsUsed[0].note) || `Workflow step ${c.workflow.currentStep}/${c.workflow.steps.length}`;
          const stepLabel = c.workflow.steps[c.workflow.currentStep - 1] || 'In progress';
          return `
            <div class="flex items-start gap-3 px-5 py-3">
              <div class="mt-0.5 w-7 h-7 rounded-full flex items-center justify-center text-white text-[10.5px] font-semibold" style="background:${fnColor(c.fn)}">${c.agentInitials}</div>
              <div class="flex-1 min-w-0">
                <div class="text-[13px]"><b>${c.agentName}</b> is on <b>${stepLabel}</b> for <span class="font-mono text-[12px] bg-ink-50 px-1 rounded">${c.id}</span>.</div>
                <div class="text-[11.5px] text-ink-500 mt-0.5">${note}</div>
              </div>
              <button data-open-case="${c.id}" class="text-[12px] font-medium text-brand-700 flex items-center gap-1 shrink-0">Review<svg class="w-3 h-3"><use href="#icon-chevron" /></svg></button>
            </div>`;
        }).join('') : `
          <div class="px-5 py-8 text-[12.5px] text-ink-500">
            No recent activity to show yet.
          </div>`;
      }
      if (focusLine) {
        focusLine.textContent = preview
          ? `${preview.case.category} - Skill: ${preview.skillLabel} - ${preview.case.sla}`
          : 'Waiting for the next eligible case.';
      }
      if (focusSub) {
        focusSub.textContent = preview
          ? `${preview.queue.name} - ${preview.count} tickets available`
          : 'Queue preview will update as your status or capacity changes.';
      }
    }
'@

$content = Replace-RegexOnce $content '(?s)<!-- ==================== HOME ==================== -->.*?<!-- ==================== MY WORK & QUEUE ==================== -->' $homeSection 'home section'

$content = Replace-LiteralOnce $content @'
    function renderCaseList() {
'@ $renderHomePage 'renderHomePage'

$content = Replace-RegexOnce $content @'
(?s)      // Delegate to smart-queue renderer if it has loaded; otherwise fallback to flat\.\r?\n      if \(typeof renderCaseListSmart === 'function'\) return renderCaseListSmart\(\);
'@ @'
      // Delegate to smart-queue renderer if it has loaded; otherwise fallback to flat.
      if (typeof renderCaseListSmart === 'function') {
        const rendered = renderCaseListSmart();
        if (typeof renderHomePage === 'function') renderHomePage();
        return rendered;
      }
      if (typeof renderHomePage === 'function') renderHomePage();
'@ 'renderCaseList refresh'

$content = Replace-LiteralOnce $content @'
      if (v === 'team') renderTeamLeadPage();
'@ @'
      if (v === 'home') renderHomePage();
      if (v === 'team') renderTeamLeadPage();
'@ 'showView home'

$content = Replace-RegexOnce $content @'
(?s)\s*// Home greeting chip\s*\r?\n\s*const homeGreeting = document\.querySelector\('section\[data-view="home"\] \.chip:first-child'\);\s*\r?\n\s*if \(homeGreeting\) \{\s*\r?\n\s*homeGreeting\.innerHTML = `<span class="w-1\.5 h-1\.5 rounded-full bg-brand-600"></span>\$\{getGreeting\(p\.name\)\}`;\s*\r?\n\s*\}\s*\r?\n\s*// Status popover header
'@ @'
      if (typeof renderHomePage === 'function') renderHomePage();
      // Status popover header
'@ 'updateProfileUI home'

$content = Replace-RegexOnce $content @'
(?s)\s*byId\('status-cap-text'\)\.textContent = `.*?cases in flight`;\s*\r?\n\s*byId\('status-skills'\)\.textContent = .*?;\s*\r?\n\s*// highlight active row in popover
'@ @'
      byId('status-cap-text').textContent = `${cap.current} / ${cap.max} cases in flight`;
      byId('status-skills').textContent = state.me.skills.map(k => HUMAN_SKILLS[k] || k).join(' Â· ');
      if (typeof renderHomePage === 'function') renderHomePage();
      // highlight active row in popover
'@ 'renderStatusChip home refresh'

$content = Replace-RegexOnce $content @'
      // Guardrails button \(home\).*?      // Diff strip dismissal \(delegated\)
'@ @'
      // Guardrails button (home)
      byId('btn-guardrails')?.addEventListener('click', () => toast('Guardrails panel would open - 1 tripped today was auto-rerouted to L2.', '', 3200));
      byId('home-pick-next')?.addEventListener('click', pickupNextOneClick);
      // Diff strip dismissal (delegated)
'@ 'home controls'

[System.IO.File]::WriteAllText($path, $content, (New-Object System.Text.UTF8Encoding($false)))
Write-Output "Updated $path"
