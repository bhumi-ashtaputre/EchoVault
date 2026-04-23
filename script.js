document.addEventListener('DOMContentLoaded', () => {
    const entryContent = document.getElementById('entry-content');
    const saveBtn = document.getElementById('save-btn');
    const echoesContainer = document.getElementById('echoes-container');
    const moodButtons = document.querySelectorAll('.mood-btn');
    const pulseContainer = document.getElementById('pulse-container');

    let selectedMood = 'Calm';

    // Mood Selection
    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            moodButtons.forEach(b => b.classList.remove('bg-primary/20', 'border-primary'));
            btn.classList.add('bg-primary/20', 'border-primary');
            selectedMood = btn.getAttribute('data-mood');
        });
    });

    // Default selection
    moodButtons[0].classList.add('bg-primary/20', 'border-primary');

    // Fetch Echoes
    const fetchEchoes = async () => {
        try {
            const response = await fetch('/api/echoes');
            const echoes = await response.json();
            renderEchoes(echoes);
        } catch (err) {
            console.error('Failed to fetch echoes:', err);
            echoesContainer.innerHTML = '<p class="text-error">Failed to load echoes. Is the server running?</p>';
        }
    };

    // Render Echoes
    const renderEchoes = (echoes) => {
        if (echoes.length === 0) {
            echoesContainer.innerHTML = '<p class="text-slate-500 col-span-2 text-center py-12">No thoughts captured yet. Start your journey above.</p>';
            return;
        }

        echoesContainer.innerHTML = echoes.map(echo => `
            <div class="glass-card rounded-xl p-6 hover:border-primary/40 transition-all duration-300 group">
                <div class="flex justify-between items-start mb-4">
                    <span class="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20 font-semibold uppercase tracking-wider">
                        ${echo.mood}
                    </span>
                    <span class="text-slate-500 text-xs">
                        ${new Date(echo.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                </div>
                <p class="text-on-surface leading-relaxed group-hover:text-white transition-colors whitespace-pre-wrap">${echo.content}</p>
            </div>
        `).join('');
    };

    // Save Vibe
    saveBtn.addEventListener('click', async () => {
        const content = entryContent.value.trim();
        if (!content) return;

        saveBtn.disabled = true;
        saveBtn.innerText = 'Saving...';

        try {
            const response = await fetch('/api/echoes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    content,
                    mood: selectedMood,
                    timestamp: new Date().toISOString()
                })
            });

            if (response.ok) {
                // Visual Feedback
                triggerPulse();
                entryContent.value = '';
                await fetchEchoes();
            }
        } catch (err) {
            console.error('Error saving vibe:', err);
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerText = 'Save Vibe';
        }
    });

    // Pulse Animation
    const triggerPulse = () => {
        const pulse = document.createElement('div');
        pulse.className = 'absolute inset-0 bg-primary/20 rounded-xl echo-pulse';
        pulseContainer.appendChild(pulse);
        setTimeout(() => pulse.remove(), 1000);
    };

    // Initial Load
    fetchEchoes();
});
