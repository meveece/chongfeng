/* 18+ 年龄门槛（仅共用版 chongfeng 引入）
 * 首次进入需确认已满 18 周岁；确认后本地记住，并在右下角常驻 18+ 标签。
 */
(function () {
    var KEY = 'ageGateConfirmed_v1';

    function storeKey() {
        var pfx = (window.APP_PREFIX || 'CHAT_APP_V3_');
        return pfx + KEY;
    }

    function injectStyle() {
        if (document.getElementById('age-gate-style')) return;
        var css = [
            '.age-gate-mask{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(18,14,18,0.93);backdrop-filter:blur(6px);}',
            '.age-gate-card{max-width:360px;width:100%;background:#fff;border-radius:20px;padding:30px 26px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,0.35);animation:ageGatePop .32s ease;}',
            '@keyframes ageGatePop{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}',
            '.age-gate-badge{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;border-radius:18px;background:#c0392b;color:#fff;font-size:24px;font-weight:800;letter-spacing:.5px;margin-bottom:16px;}',
            '.age-gate-title{font-size:18px;font-weight:700;color:#222;margin:0 0 10px;}',
            '.age-gate-desc{font-size:13px;line-height:1.7;color:#666;margin:0 0 22px;}',
            '.age-gate-btns{display:flex;flex-direction:column;gap:10px;}',
            '.age-gate-btn{border:none;border-radius:13px;padding:12px 16px;font-size:14px;font-weight:600;cursor:pointer;transition:opacity .18s;}',
            '.age-gate-btn:active{opacity:.85;}',
            '.age-gate-btn.primary{background:#c0392b;color:#fff;}',
            '.age-gate-btn.ghost{background:#f1f1f3;color:#555;}',
            '.age-badge{position:fixed;right:12px;bottom:12px;z-index:100;display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:22px;padding:0 8px;border-radius:7px;background:rgba(192,57,43,0.92);color:#fff;font-size:11px;font-weight:700;letter-spacing:.5px;pointer-events:none;}'
        ].join('\n');
        var st = document.createElement('style');
        st.id = 'age-gate-style';
        st.textContent = css;
        document.head.appendChild(st);
    }

    function alreadyConfirmed() {
        try { return localStorage.getItem(storeKey()) === 'true'; } catch (e) { return false; }
    }

    function showBadge() {
        if (document.getElementById('age-badge')) return;
        injectStyle();
        var b = document.createElement('div');
        b.id = 'age-badge';
        b.className = 'age-badge';
        b.textContent = '18+';
        document.body.appendChild(b);
    }

    function showGate() {
        injectStyle();
        var mask = document.createElement('div');
        mask.className = 'age-gate-mask';
        mask.id = 'age-gate-mask';
        mask.innerHTML =
            '<div class="age-gate-card">' +
                '<div class="age-gate-badge">18+</div>' +
                '<div class="age-gate-title">仅限年满 18 周岁用户</div>' +
                '<div class="age-gate-desc">本站为虚构角色扮演互动内容，仅面向 18 周岁及以上成年人。请确认你已达到所在法定成年年龄；继续使用即表示你理解并同意对自身使用行为负责。</div>' +
                '<div class="age-gate-btns">' +
                    '<button class="age-gate-btn primary" id="age-gate-enter">我已满 18 周岁，进入</button>' +
                    '<button class="age-gate-btn ghost" id="age-gate-leave">我未满 18 周岁</button>' +
                '</div>' +
            '</div>';
        document.body.appendChild(mask);

        var enterBtn = document.getElementById('age-gate-enter');
        var leaveBtn = document.getElementById('age-gate-leave');

        enterBtn.addEventListener('click', function () {
            try { localStorage.setItem(storeKey(), 'true'); } catch (e) { }
            mask.remove();
            showBadge();
        });

        leaveBtn.addEventListener('click', function () {
            var card = mask.querySelector('.age-gate-card');
            card.innerHTML =
                '<div class="age-gate-title">请离开本页面</div>' +
                '<div class="age-gate-desc">本站不对未满 18 周岁用户开放，请关闭当前页面。</div>';
        });
    }

    function init() {
        if (alreadyConfirmed()) { showBadge(); return; }
        showGate();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
