<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Zynova AI - Workspace</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: #ffffff;
      background-image:
        linear-gradient(to right, #e5e7eb 1px, transparent 1px),
        linear-gradient(to bottom, #e5e7eb 1px, transparent 1px);
      background-size: 24px 24px;
      font-family: system-ui, -apple-system, sans-serif;
    }

    @keyframes modalPop {
      0% { opacity: 0; transform: translateY(12px) scale(0.97); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes pulseRing {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 23, 42, 0.35); }
      70% { transform: scale(1); box-shadow: 0 0 0 12px rgba(15, 23, 42, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(15, 23, 42, 0); }
    }

    .anim-modal {
      animation: modalPop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .anim-pulse-ring {
      animation: pulseRing 1.8s infinite;
    }

    .bottom-fade {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      height: 205px;
      background: linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0.98) 65%);
      pointer-events: none;
      z-index: 10;
    }

    .wave-bar {
      width: 3px;
      min-height: 5px;
      max-height: 36px;
      border-radius: 9999px;
      background: #0f172a;
      transition: height 0.08s ease;
    }

    .plan-golden {
      background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 55%, #fde68a 100%);
      border: 2px solid #f59e0b;
      color: #78350f;
    }

    .plan-diamond {
      background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 55%, #bae6fd 100%);
      border: 2px solid #0284c7;
      color: #0c4a6e;
    }

    .plan-purple {
      background: linear-gradient(135deg, #2e1065 0%, #3b0764 55%, #1e1b4b 100%);
      border: 2px solid #7e22ce;
      color: #f3e8ff;
    }
  </style>
</head>
<body>

  <!-- ==================== TOP BAR ==================== -->
  <header class="fixed top-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-3.5 py-2.5">
    <div class="max-w-lg mx-auto flex items-center justify-between gap-2">
      <!-- Top-Left Profile Trigger (user####) -->
      <button type="button" id="topProfileTrigger" onclick="handleTopProfileClick()" class="flex items-center gap-2 min-w-0 text-left active:scale-95 transition">
        <div class="relative w-9 h-9 rounded-full overflow-hidden border border-slate-300 shadow-xs shrink-0">
          <img id="topProfileAvatar" src="https://i.ibb.co.com/ns09bYyg/Project-10-BF80-DC5.png" alt="Profile" class="w-full h-full object-cover" />
        </div>

        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span id="topDisplayName" class="text-xs font-extrabold text-slate-900 truncate">user98494848</span>
            <span id="adminBadge" class="hidden text-[9px] font-extrabold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full">Admin</span>
          </div>
          <div id="loginStatusText" class="text-[10px] font-medium text-slate-400 truncate">Not login yet</div>
        </div>
      </button>

      <!-- Right Controls: Get Plus + Login / Sign Up -->
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" onclick="openPlanSelectModal()" class="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-amber-300 px-3 py-1.5 rounded-xl text-[11px] font-extrabold shadow-sm transition active:scale-95">
          <i class="fa-solid fa-crown text-amber-400"></i>
          <span>Get Plus</span>
        </button>

        <button type="button" id="authBtn" onclick="openAuthModal()" class="bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-1.5 rounded-xl text-[11px] font-bold transition active:scale-95">
          <span>Login / Sign Up</span>
        </button>
      </div>
    </div>
  </header>

  <!-- ==================== PROJECTS SECTION ==================== -->
  <div class="fixed top-14 left-0 right-0 bottom-44 max-w-lg mx-auto px-4 pt-3 z-15 flex flex-col">
    <div class="bg-white/95 backdrop-blur border border-slate-200/90 rounded-2xl p-3 shadow-sm space-y-2.5 shrink-0">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span class="text-sm font-extrabold text-slate-900">Projects</span>
          <span id="projectCountBadge" class="text-[11px] font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-full">0</span>
        </div>

        <button type="button" id="layoutToggleBtn" onclick="toggleProjectLayout()" class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition active:scale-95">
          <i id="layoutToggleIcon" class="fa-solid fa-bars text-xs"></i>
          <span id="layoutToggleLabel">3-Line</span>
        </button>
      </div>

      <div class="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus-within:border-slate-400 transition">
        <i class="fa-solid fa-magnifying-glass text-slate-400 text-xs"></i>
        <input id="projectSearchInput" type="text" oninput="renderProjects()" placeholder="Search project (e.g. 1, 2, a...)" class="flex-1 bg-transparent outline-none text-xs text-slate-800 placeholder-slate-400" />
        <button type="button" id="clearSearchBtn" onclick="clearSearch()" class="hidden text-slate-400 hover:text-slate-700 text-xs">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>

    <div id="projectsListWrap" class="flex-1 overflow-y-auto pt-3 pb-6"></div>
  </div>

  <!-- Floating Project Action Menu -->
  <div id="floatingProjectMenu" class="hidden fixed z-[9999] w-36 bg-white border border-slate-200 rounded-2xl shadow-2xl p-1.5 space-y-0.5 anim-modal">
    <button type="button" onclick="handleFloatingPreview()" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-700 hover:bg-slate-100 transition">
      <i class="fa-regular fa-eye text-blue-600 w-3.5"></i>
      <span>Preview</span>
    </button>
    <button type="button" onclick="handleFloatingDownload()" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-700 hover:bg-slate-100 transition">
      <i class="fa-solid fa-download text-emerald-600 w-3.5"></i>
      <span>Download</span>
    </button>
    <button type="button" onclick="handleFloatingDelete()" class="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 transition">
      <i class="fa-solid fa-trash-can w-3.5"></i>
      <span>Delete</span>
    </button>
  </div>

  <!-- Soft Bottom White Gradient -->
  <div class="bottom-fade"></div>

  <!-- ==================== FIXED BOTTOM PROMPT CARD ==================== -->
  <div class="fixed bottom-4 left-4 right-4 max-w-lg mx-auto z-20">
    <div class="bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-3xl p-4 shadow-xl space-y-3">

      <div class="flex items-center justify-between gap-2">
        <button type="button" id="boxSlotBtn" onclick="handleBoxSlotClick()" class="relative w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 flex items-center justify-center transition active:scale-95 overflow-visible shrink-0">
          <i id="slotPlusIcon" class="fa-solid fa-plus text-slate-600 text-lg"></i>

          <div id="slotPreviewWrap" class="hidden w-full h-full rounded-2xl overflow-hidden bg-slate-900 flex items-center justify-center">
            <img id="slotThumbImg" src="" class="hidden w-full h-full object-cover" />
            <i id="slotThumbIcon" class="hidden fa-solid fa-film text-white text-base"></i>
          </div>

          <span id="slotCountBadge" class="hidden absolute -bottom-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 rounded-full bg-white border border-slate-200 shadow text-[11px] font-extrabold text-slate-900 flex items-center justify-center">
            1
          </span>
        </button>

        <select id="aiProviderSelect" class="bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1.5 text-[11px] font-bold text-slate-800 outline-none">
          <option value="auto">Auto Router</option>
          <option value="gemini">Google AI Studio (Gemini)</option>
          <option value="fal">Fal.ai (Fast Image/Video)</option>
          <option value="replicate">Replicate (Enhance/Upscale)</option>
          <option value="elevenlabs">ElevenLabs (Voice TTS)</option>
          <option value="openai">OpenAI (Image/Voice)</option>
        </select>

        <button type="button" id="daily3CreditBtn" onclick="openDailyRewardModal()" class="flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-xl text-[11px] font-extrabold text-slate-900 transition active:scale-95 shrink-0">
          <i class="fa-solid fa-gift text-amber-500"></i>
          <span id="creditBalanceText">0 credits</span>
          <span id="dailyPillStatus" class="text-[10px] font-bold text-amber-700 bg-amber-200/70 px-1.5 py-0.5 rounded-md">Claim +3</span>
        </button>
      </div>

      <textarea id="promptBox" rows="2" placeholder="Describe what you want to generate (text, image, upscale, voice, video)..." class="w-full bg-transparent outline-none resize-none text-sm text-slate-800 placeholder-slate-400 leading-relaxed"></textarea>

      <div class="flex items-center justify-end pt-1">
        <button type="button" id="startBtn" onclick="startGeneration()" class="px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition active:scale-95 flex items-center gap-2">
          <i class="fa-solid fa-wand-magic-sparkles text-amber-300"></i>
          <span id="startBtnText">Start</span>
        </button>
      </div>
    </div>
  </div>

  <!-- ==================== AI GENERATION LOADING POP-UP ==================== -->
  <div id="aiLoadingModal" class="hidden fixed inset-0 z-[70] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-xs rounded-3xl p-6 shadow-2xl border border-slate-200 text-center space-y-4 anim-modal">
      <div class="w-14 h-14 rounded-2xl bg-slate-900 text-amber-300 flex items-center justify-center mx-auto text-xl anim-pulse-ring">
        <i class="fa-solid fa-wand-magic-sparkles"></i>
      </div>
      <div class="space-y-1">
        <h3 class="text-sm font-extrabold text-slate-900">Generating AI Output...</h3>
        <p id="aiLoadingStepText" class="text-xs text-slate-500">Connecting to AI model...</p>
      </div>
      <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
        <div id="aiLoadingBar" class="h-full w-1/4 bg-slate-900 rounded-full transition-all duration-300"></div>
      </div>
      <p id="aiApiKeyHintText" class="text-[10px] font-semibold text-slate-400"></p>
    </div>
  </div>

  <!-- ==================== DAILY REWARD POP-UP ==================== -->
  <div id="dailyRewardModal" class="hidden fixed inset-0 z-[65] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-xs rounded-3xl p-5 shadow-2xl border border-slate-200 text-center space-y-4 anim-modal">
      <div class="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-2xl shadow-xs">
        <i class="fa-solid fa-gift"></i>
      </div>
      <div class="space-y-1">
        <h3 class="text-base font-extrabold text-slate-900">Daily Reward</h3>
        <p class="text-xs text-slate-500">Collect <span class="font-bold text-slate-800">3 credits</span> once every 24 hours.</p>
        <p id="dailyModalTimerText" class="text-[11px] font-bold text-amber-700 pt-1"></p>
      </div>
      <div class="space-y-2">
        <button type="button" id="claimRewardActionBtn" onclick="claim24hCredits()" class="w-full py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-md transition active:scale-95">
          Claim 3 Credits
        </button>
        <button type="button" onclick="closeDailyRewardModal()" class="w-full py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition">
          Close
        </button>
      </div>
    </div>
  </div>

  <!-- ==================== PROFILE PAGE ==================== -->
  <div id="profilePageModal" class="hidden fixed inset-0 z-50 bg-white overflow-y-auto anim-modal">
    <div class="max-w-lg mx-auto min-h-full p-4 pb-10 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-200 pb-3">
        <button type="button" onclick="closeProfilePage()" class="flex items-center gap-2 text-xs font-extrabold text-slate-800 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl transition active:scale-95">
          <i class="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </button>
        <span class="text-sm font-extrabold text-slate-900">Profile</span>
        <span id="profileAccountMeta" class="text-[11px] font-bold text-slate-400">User #98494848</span>
      </div>

      <div class="bg-slate-50 border border-slate-200 rounded-3xl p-4 flex flex-col items-center text-center space-y-3">
        <div class="relative w-24 h-24 rounded-full overflow-hidden border-2 border-slate-300 shadow-sm bg-white">
          <img id="profilePageAvatar" src="https://i.ibb.co.com/ns09bYyg/Project-10-BF80-DC5.png" alt="Avatar" class="w-full h-full object-cover" />
        </div>
        <button type="button" onclick="document.getElementById('pfpFileInput').click()" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition active:scale-95">
          <i class="fa-solid fa-camera mr-1.5"></i>Change Photo
        </button>
        <input id="pfpFileInput" type="file" accept="image/*" class="hidden" onchange="onProfilePhotoPicked(event)" />
      </div>

      <div class="bg-white border border-slate-200 rounded-3xl p-4 space-y-2.5 shadow-xs">
        <label for="profileNameInput" class="block text-xs font-extrabold text-slate-900">Display Name</label>
        <div class="flex items-center gap-2">
          <input id="profileNameInput" type="text" class="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 outline-none focus:border-slate-900 transition" />
          <button type="button" onclick="saveProfileName()" class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition active:scale-95">
            Save
          </button>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2.5">
        <button type="button" onclick="switchProfileSubView('redeem')" id="btnSubRedeem" class="py-3 px-3 rounded-2xl bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-xs transition active:scale-95">
          <i class="fa-solid fa-ticket"></i>
          <span>Redeem Code</span>
        </button>
        <button type="button" onclick="switchProfileSubView('badges')" id="btnSubBadges" class="py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-2 transition active:scale-95">
          <i class="fa-solid fa-award"></i>
          <span>Badges</span>
        </button>
      </div>

      <div id="profileSubRedeem" class="bg-white border border-slate-200 rounded-3xl p-4 space-y-2.5 shadow-xs">
        <div class="flex items-center justify-between">
          <label for="redeemCodeInput" class="text-xs font-extrabold text-slate-900">Redeem Code</label>
          <span class="text-[10px] font-bold text-slate-400">One-time use per account</span>
        </div>
        <div class="flex items-center gap-2">
          <input id="redeemCodeInput" type="text" placeholder="Enter redeem code..." class="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono uppercase outline-none focus:border-slate-900 transition" />
          <button type="button" onclick="applyRedeemCode()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition active:scale-95">
            Redeem
          </button>
        </div>
        <p id="redeemFeedbackText" class="text-[11px] font-semibold text-slate-500 min-h-[16px]"></p>
        <div id="redeemedMembershipInfo" class="hidden text-[11px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2"></div>
      </div>

      <div id="profileSubBadges" class="hidden bg-white border border-slate-200 rounded-3xl p-4 space-y-3 shadow-xs">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold text-slate-900">Badges</span>
          <span class="text-[10px] font-bold text-slate-400">Permanent Honor</span>
        </div>
        <div id="earnedBadgesContainer" class="space-y-3"></div>
      </div>
    </div>
  </div>

  <!-- ==================== STEP A: PLAN SELECTION POP-UP ==================== -->
  <div id="planSelectModal" class="hidden fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto anim-modal">
      <div class="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">Select a Plan</h3>
          <p class="text-[11px] text-slate-500">Choose your Zynova Plus duration</p>
        </div>
        <button type="button" onclick="closePlanSelectModal()" class="w-8 h-8 rounded-full bg-slate-200/70 text-slate-600 flex items-center justify-center text-xs">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="p-4 space-y-3">
        <button type="button" onclick="choosePlanAndOpenPayment('1 Month', '$1', 'Golden')" class="w-full plan-golden rounded-2xl p-4 text-left shadow-md transition hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-medal text-amber-600"></i>
              <span class="text-sm font-extrabold">1 Month</span>
              <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-900">Golden</span>
            </div>
            <p class="text-[11px] opacity-80 mt-1">Monthly Zynova Plus access</p>
          </div>
          <div class="text-lg font-black">$1</div>
        </button>

        <button type="button" onclick="choosePlanAndOpenPayment('3 Month', '$2.5', 'Diamond')" class="w-full plan-diamond rounded-2xl p-4 text-left shadow-md transition hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <i class="fa-regular fa-gem text-sky-600"></i>
              <span class="text-sm font-extrabold">3 Month</span>
              <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-900">Diamond</span>
            </div>
            <p class="text-[11px] opacity-80 mt-1">Quarterly Zynova Plus bundle</p>
          </div>
          <div class="text-lg font-black">$2.5</div>
        </button>

        <button type="button" onclick="choosePlanAndOpenPayment('12 Month / 1 Year', '$8', 'Dark Purple')" class="w-full plan-purple rounded-2xl p-4 text-left shadow-lg transition hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between">
          <div>
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-crown text-purple-300"></i>
              <span class="text-sm font-extrabold">12 Month / 1 Year</span>
              <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-purple-400/25 text-purple-200">Dark Purple</span>
            </div>
            <p class="text-[11px] text-purple-200/80 mt-1">Full year Zynova Plus access</p>
          </div>
          <div class="text-lg font-black text-purple-200">$8</div>
        </button>
      </div>
    </div>
  </div>

  <!-- ==================== STEP B: GLOBAL PAYMENT MODAL ==================== -->
  <div id="getPlusModal" class="hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto anim-modal">
      <div class="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
        <div>
          <h3 class="text-sm font-extrabold text-slate-900">Get Zynova Plus</h3>
          <p class="text-[11px] text-slate-500">Global Checkout & Bank Settlement</p>
        </div>
        <button type="button" onclick="closeGetPlusModal()" class="w-8 h-8 rounded-full bg-slate-200/70 text-slate-600 flex items-center justify-center text-xs">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="p-5 space-y-4">
        <div id="selectedPlanBanner" class="rounded-2xl px-3.5 py-2.5 flex items-center justify-between plan-golden">
          <div class="flex items-center gap-2">
            <span id="selectedPlanName" class="text-xs font-extrabold">1 Month</span>
            <span id="selectedPlanBadge" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/40">Golden</span>
          </div>
          <div class="flex items-center gap-2.5">
            <span id="selectedPlanPrice" class="text-sm font-black">$1</span>
            <button type="button" onclick="backToPlanSelect()" class="text-[11px] font-bold underline">Change</button>
          </div>
        </div>

        <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold text-slate-900">Global Payment</span>
            <span class="text-[10px] font-bold bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Global</span>
          </div>
          <p class="text-[11px] text-slate-600 leading-relaxed">
            Pay globally online via card / global checkout. Funds settle to your configured bank account.
          </p>
          <div class="text-[11px] font-mono bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-700 break-all">
            <span class="font-bold">Bank Settlement:</span> <span id="globalBankInfoDisplay"></span>
          </div>
          <button type="button" onclick="launchGlobalCheckout()" class="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold shadow-md flex items-center justify-center gap-2 transition active:scale-95">
            <i class="fa-solid fa-globe text-amber-300"></i>
            <span id="globalCheckoutBtnLabel">Continue Global Payment ($1)</span>
          </button>
          <p id="globalCheckoutHint" class="text-[10px] font-semibold text-slate-400 text-center"></p>
        </div>
      </div>
    </div>
  </div>

  <!-- ==================== GLOBAL PAYMENT POP-UP ==================== -->
  <div id="trxPopupModal" class="hidden fixed inset-0 z-[60] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-xs rounded-3xl p-5 shadow-2xl border border-slate-200 text-center space-y-3.5 anim-modal">
      <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto text-lg">
        <i class="fa-solid fa-globe"></i>
      </div>
      <div>
        <h3 id="trxPopupHeading" class="text-sm font-extrabold text-slate-900">Global Checkout</h3>
        <p id="trxPopupDetail" class="text-xs text-slate-600 mt-1 break-all"></p>
        <p id="trxPopupSubtext" class="text-[11px] text-slate-400 mt-1"></p>
      </div>
      <button type="button" onclick="closeTrxPopup()" class="w-full py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-bold">
        Done
      </button>
    </div>
  </div>

  <!-- ==================== ASSETS & ATTACHMENTS MODALS ==================== -->
  <div id="assetsModal" class="hidden fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] flex items-end justify-center">
    <div class="bg-white w-full max-w-lg rounded-t-3xl p-5 shadow-2xl border-t border-slate-200 max-h-[82vh] flex flex-col anim-modal">
      <div class="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-4"></div>

      <div class="flex items-center justify-between pb-3 border-b border-slate-100">
        <span class="text-sm font-extrabold text-slate-900">Assets & Media</span>
        <button type="button" onclick="closeAssetsDrawer()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-xs">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div class="grid grid-cols-5 gap-2 py-3.5 border-b border-slate-100">
        <button type="button" onclick="document.getElementById('photoInput').click()" class="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition active:scale-95">
          <i class="fa-regular fa-image text-blue-600 text-base"></i>
          <span class="text-[10px] font-bold text-slate-700 text-center leading-tight">Add photo</span>
        </button>

        <button type="button" onclick="document.getElementById('cameraInput').click()" class="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition active:scale-95">
          <i class="fa-solid fa-camera text-emerald-600 text-base"></i>
          <span class="text-[10px] font-bold text-slate-700 text-center leading-tight">Open camera</span>
        </button>

        <button type="button" onclick="document.getElementById('videoInput').click()" class="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition active:scale-95">
          <i class="fa-solid fa-video text-purple-600 text-base"></i>
          <span class="text-[10px] font-bold text-slate-700 text-center leading-tight">Add video</span>
        </button>

        <button type="button" onclick="document.getElementById('voiceFileInput').click()" class="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/70 transition active:scale-95">
          <i class="fa-solid fa-file-audio text-amber-600 text-base"></i>
          <span class="text-[10px] font-bold text-slate-700 text-center leading-tight">Add voice</span>
        </button>

        <button type="button" onclick="openVoiceRecorderBox()" class="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200/70 transition active:scale-95">
          <i class="fa-solid fa-microphone text-rose-600 text-base"></i>
          <span class="text-[10px] font-bold text-rose-700 text-center leading-tight">Start voice</span>
        </button>
      </div>

      <div id="voiceRecorderPanel" class="hidden my-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span id="recDot" class="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
            <span id="recStatus" class="text-xs font-bold text-slate-800">Recording Voice...</span>
          </div>
          <span id="recTimer" class="text-xs font-mono font-bold text-slate-600">00:00</span>
        </div>

        <div id="visualizerBars" class="h-11 bg-white border border-slate-200 rounded-xl px-3 flex items-center justify-center gap-1 overflow-hidden"></div>

        <div id="recActiveControls" class="flex items-center justify-center gap-4">
          <button type="button" onclick="togglePauseRec()" class="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-800 flex items-center justify-center shadow-sm active:scale-95">
            <i id="pauseIcon" class="fa-solid fa-pause text-xs"></i>
          </button>
          <button type="button" onclick="stopRecToPreview()" class="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-md ring-4 ring-rose-100 active:scale-90">
            <span class="w-3.5 h-3.5 rounded-sm bg-white block"></span>
          </button>
        </div>

        <div id="recPreviewControls" class="hidden space-y-2.5 pt-1">
          <div class="flex items-center justify-between text-[11px] text-slate-600">
            <span id="tempRecName" class="font-bold truncate"></span>
            <span class="text-emerald-600 font-bold">Preview Ready</span>
          </div>
          <audio id="tempRecAudio" controls class="w-full h-8"></audio>
          <div class="flex justify-end gap-2">
            <button type="button" onclick="deleteTempRec()" class="px-3 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold">Delete</button>
            <button type="button" onclick="addTempRecToAssets()" class="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Add</button>
          </div>
        </div>
      </div>

      <div class="flex-1 overflow-y-auto py-3">
        <div id="assetsGrid" class="grid grid-cols-3 gap-2.5"></div>
        <p id="emptyAssetsHint" class="text-center text-xs text-slate-400 py-8">No media added yet. Pick photo, video, or voice above.</p>
      </div>

      <div class="pt-3 border-t border-slate-100">
        <button type="button" onclick="applySelection()" class="w-full py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-md flex items-center justify-center gap-2 transition active:scale-95">
          <span>Use Selection</span>
          <span id="modalSelCount" class="w-5 h-5 rounded-full bg-white text-slate-900 text-[11px] font-extrabold flex items-center justify-center">0</span>
        </button>
      </div>
    </div>
  </div>

  <div id="attachmentsModal" class="hidden fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-[2px] flex items-end justify-center">
    <div class="bg-white w-full max-w-lg rounded-t-3xl p-5 shadow-2xl border-t border-slate-200 space-y-4 anim-modal">
      <div class="w-10 h-1 bg-slate-300 rounded-full mx-auto"></div>
      <div class="flex items-center justify-between">
        <span id="attachmentsTitle" class="text-sm font-extrabold text-slate-900">0 attachments</span>
        <button type="button" onclick="clearAllAttachments()" class="text-xs font-bold text-slate-500 hover:text-rose-600">Clear All</button>
      </div>
      <div id="attachmentsStrip" class="flex items-center gap-3 overflow-x-auto py-2"></div>
      <div id="inspectorBox" class="hidden p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
        <div class="flex items-center justify-between">
          <span id="inspectorName" class="text-xs font-bold text-slate-800 truncate"></span>
          <button type="button" onclick="document.getElementById('inspectorBox').classList.add('hidden')" class="text-xs text-slate-400 hover:text-slate-700">Hide</button>
        </div>
        <div id="inspectorMedia"></div>
      </div>
      <button type="button" onclick="closeAttachmentsDrawer()" class="w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 transition">
        Done
      </button>
    </div>
  </div>

  <!-- Project Preview & Delete Modals -->
  <div id="projectPreviewModal" class="hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl border border-slate-200 space-y-4 max-h-[85vh] overflow-y-auto anim-modal">
      <div class="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <h3 id="previewProjTitle" class="text-sm font-extrabold text-slate-900">Project Preview</h3>
          <p id="previewProjDate" class="text-[11px] text-slate-400"></p>
        </div>
        <button type="button" onclick="closeProjectPreview()" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-xs">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5">
        <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Prompt</span>
        <p id="previewProjPrompt" class="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap"></p>
      </div>
      <div class="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-3.5 space-y-2.5">
        <span class="text-[10px] font-bold uppercase tracking-wider text-blue-500 block">AI Generated Result</span>
        <p id="previewProjResult" class="text-xs text-slate-800 leading-relaxed whitespace-pre-wrap"></p>
        <div id="previewProjOutputMedia" class="space-y-2"></div>
      </div>
      <div id="previewProjMediaList" class="space-y-3"></div>
    </div>
  </div>

  <div id="deleteConfirmModal" class="hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-xs rounded-3xl p-5 shadow-2xl border border-slate-200 text-center space-y-4 anim-modal">
      <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto text-lg">
        <i class="fa-solid fa-triangle-exclamation"></i>
      </div>
      <div>
        <h3 class="text-base font-extrabold text-slate-900">Are you sure?</h3>
        <p class="text-xs text-slate-500 mt-1">Do you really want to delete this project?</p>
      </div>
      <div class="flex items-center gap-2.5 pt-1">
        <button type="button" onclick="closeDeleteModal()" class="flex-1 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition">Cancel</button>
        <button type="button" onclick="confirmDeleteProject()" class="flex-1 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md transition">Delete</button>
      </div>
    </div>
  </div>

  <!-- Auth Modal -->
  <div id="authModal" class="hidden fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4">
    <div class="bg-white w-full max-w-sm rounded-3xl p-6 shadow-2xl border border-slate-200 space-y-4 anim-modal">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-base font-extrabold text-slate-900">Login / Sign Up</h3>
          <p id="authPromptMessage" class="text-[11px] text-slate-500">Please log in or sign up to access Zynova AI Workspace</p>
        </div>
        <button type="button" onclick="closeAuthModal()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <div class="space-y-2.5">
        <input type="email" id="authEmailInput" placeholder="Email" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-slate-900 transition" />
        <input type="password" id="authPassInput" placeholder="Password" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:border-slate-900 transition" />
        <p id="authErrorText" class="text-[11px] font-semibold text-rose-600 hidden"></p>
        <button type="button" id="submitAuthBtn" onclick="performUserSignIn()" class="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition active:scale-95">Login / Sign Up</button>
      </div>
      <div class="space-y-2">
        <button type="button" id="googleAuthBtn" onclick="socialSignIn('Google')" class="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-800 transition active:scale-95">
          <i class="fa-brands fa-google text-rose-500"></i>
          <span>Continue with Google</span>
        </button>
        <button type="button" id="appleAuthBtn" onclick="socialSignIn('Apple')" class="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl bg-black hover:bg-slate-900 text-xs font-bold text-white transition active:scale-95">
          <i class="fa-brands fa-apple text-sm"></i>
          <span>Continue with Apple</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Hidden Native File Inputs -->
  <input id="photoInput" type="file" accept="image/*" class="hidden" onchange="onMediaPicked(event, 'photo')" />
  <input id="cameraInput" type="file" accept="image/*" capture="environment" class="hidden" onchange="onMediaPicked(event, 'photo')" />
  <input id="videoInput" type="file" accept="video/*" class="hidden" onchange="onMediaPicked(event, 'video')" />
  <input id="voiceFileInput" type="file" accept="audio/*" class="hidden" onchange="onMediaPicked(event, 'voice')" />

  <script>
    const DEFAULT_PFP_URL = "https://i.ibb.co.com/ns09bYyg/Project-10-BF80-DC5.png";
    const MILESTONE_100K = 100000;

    // =========================================================================
    // CONFIGURATION SLOTS:
    // Line 547: STARTING_USER_NUMBER -> Next user sequence number
    // Line 548: GOOGLE_AI_STUDIO_KEY -> Gemini API key (free tier / studio)
    // Line 549: REPLICATE_API_KEY -> Replicate API key (r8_...)
    // Line 550: FAL_AI_API_KEY -> fal.ai API key
    // Line 551: ELEVENLABS_API_KEY -> ElevenLabs API key
    // Line 552: OPENAI_API_KEY -> OpenAI API key (sk-...)
    // Line 553: MODELS -> Model IDs for each provider
    // Line 560: GLOBAL_BANK_ACCOUNT -> Your bank account details (kept blank)
    // Lines 561-565: GLOBAL_CHECKOUT_LINKS -> Global payment checkout links
    // Line 566: REDEEM_CODES -> One-time redeem codes per account
    // =========================================================================
    const ZYNOVA_CONFIG = {
      STARTING_USER_NUMBER: 98494848,
      GOOGLE_AI_STUDIO_KEY: "",
      REPLICATE_API_KEY: "",
      FAL_AI_API_KEY: "",
      ELEVENLABS_API_KEY: "",
      OPENAI_API_KEY: "",
      MODELS: {
        gemini: "gemini-2.5-flash",
        falImage: "fal-ai/flux/schnell",
        replicateModel: "black-forest-labs/flux-schnell",
        elevenVoiceId: "21m00Tcm4TlvDq8ikWAM",
        elevenModel: "eleven_multilingual_v2",
        openaiImageModel: "gpt-image-1"
      },
      GLOBAL_BANK_ACCOUNT: "",
      GLOBAL_CHECKOUT_LINKS: {
        "1 Month": "",
        "3 Month": "",
        "12 Month / 1 Year": ""
      },
      REDEEM_CODES: {},
      earlybirdBuyersCount: 0,
      southestBuyersCount: 0
    };

    // ==================== AUTH & USER SEQUENCE ====================
    let isLoggedIn = localStorage.getItem("zynova_is_logged_in") === "true";

    function getOrCreateUserNumber() {
      let num = Number(localStorage.getItem("zynova_user_seq") || 0);
      if (!num) {
        const storedGlobal = Number(localStorage.getItem("zynova_global_user_count") || 0);
        const nextSeq = storedGlobal > 0 ? storedGlobal + 1 : ZYNOVA_CONFIG.STARTING_USER_NUMBER;
        localStorage.setItem("zynova_global_user_count", String(nextSeq));
        num = nextSeq;
        localStorage.setItem("zynova_user_seq", String(num));
      }
      return num;
    }

    const userSeqNumber = getOrCreateUserNumber();
    let profileName = localStorage.getItem("zynova_profile_name") || `user${userSeqNumber}`;
    let profilePhoto = localStorage.getItem("zynova_profile_pfp") || DEFAULT_PFP_URL;
    let usedRedeemCodes = JSON.parse(localStorage.getItem("zynova_used_redeem_codes") || "[]");
    let bonusMembershipDays = Number(localStorage.getItem("zynova_bonus_days") || 0);
    let hasEarlybirdBadge = localStorage.getItem("zynova_ach_earlybird") === "true";
    let hasSouthestBadge = localStorage.getItem("zynova_ach_southest") === "true";

    function openAuthModal(customMsg) {
      document.getElementById("authErrorText").classList.add("hidden");
      document.getElementById("authPromptMessage").innerText =
        customMsg || "Please log in or sign up to access Zynova AI Workspace";
      document.getElementById("authModal").classList.remove("hidden");
    }

    function closeAuthModal() {
      document.getElementById("authModal").classList.add("hidden");
    }

    function handleTopProfileClick() {
      if (!isLoggedIn) {
        openAuthModal("You are not logged in yet. Please login or sign up first.");
        return;
      }
      openProfilePage();
    }

    function completeLoginSession(labelText, email = "") {
      isLoggedIn = true;
      localStorage.setItem("zynova_is_logged_in", "true");
      localStorage.setItem("zynova_login_label", labelText);

      document.getElementById("loginStatusText").innerText = labelText;
      closeAuthModal();

      if (email && email.toLowerCase() === "nx84989@gmail.com") {
        localStorage.setItem("zynova_is_admin", "true");
        document.getElementById("adminBadge").classList.remove("hidden");
      }
      openProfilePage();
    }

    function performUserSignIn() {
      const email = document.getElementById("authEmailInput").value.trim();
      const pass = document.getElementById("authPassInput").value.trim();
      const errEl = document.getElementById("authErrorText");

      if (!email || !pass) {
        errEl.innerText = "Please enter both email and password.";
        errEl.classList.remove("hidden");
        return;
      }

      errEl.classList.add("hidden");
      syncProfileUI();
      completeLoginSession(email, email);
    }

    function socialSignIn(provider) {
      completeLoginSession(`${provider} Account`);
    }

    // ==================== PROFILE, REDEEM & BADGES ====================
    function syncProfileUI() {
      document.getElementById("topDisplayName").innerText = profileName;
      document.getElementById("profileNameInput").value = profileName;
      document.getElementById("topProfileAvatar").src = profilePhoto;
      document.getElementById("profilePageAvatar").src = profilePhoto;
      document.getElementById("profileAccountMeta").innerText = `User #${userSeqNumber}`;

      const badgeBox = document.getElementById("redeemedMembershipInfo");
      const parts = [];
      if (bonusMembershipDays > 0) parts.push(`Redeemed Membership: +${bonusMembershipDays} day(s)`);
      if (hasEarlybirdBadge) {
        const advActive = ZYNOVA_CONFIG.earlybirdBuyersCount >= MILESTONE_100K;
        parts.push(advActive ? "Earlybird Advantage: 1 Year Free Active" : "Earlybird Advantage: Pending 100k Milestone");
      }
      if (hasSouthestBadge) {
        const advActive = ZYNOVA_CONFIG.southestBuyersCount >= MILESTONE_100K;
        parts.push(advActive ? "Southest Advantage: 3 Years Free Active" : "Southest Advantage: Pending 100k Milestone");
      }

      if (parts.length > 0) {
        badgeBox.classList.remove("hidden");
        badgeBox.innerText = parts.join(" • ");
      } else {
        badgeBox.classList.add("hidden");
      }

      renderEarnedBadges();
    }

    function renderEarnedBadges() {
      const container = document.getElementById("earnedBadgesContainer");
      const cards = [];

      if (hasEarlybirdBadge) {
        const advActive = ZYNOVA_CONFIG.earlybirdBuyersCount >= MILESTONE_100K;
        cards.push(`
          <div class="rounded-2xl p-3.5 border border-amber-300 bg-amber-50/70 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-award text-amber-600 text-base"></i>
                <span class="text-xs font-extrabold text-amber-950">Honor of Earlybird</span>
              </div>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900">Permanent Honor</span>
            </div>
            <p class="text-[11px] text-amber-900/80">1 year free subscription advantage activates at 100k 1-Month buyers (${ZYNOVA_CONFIG.earlybirdBuyersCount}/${MILESTONE_100K}). Advantage: ${advActive ? "ON" : "Pending"}.</p>
          </div>
        `);
      }

      if (hasSouthestBadge) {
        const advActive = ZYNOVA_CONFIG.southestBuyersCount >= MILESTONE_100K;
        cards.push(`
          <div class="rounded-2xl p-3.5 border border-purple-300 bg-purple-50/70 space-y-1">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <i class="fa-solid fa-crown text-purple-700 text-base"></i>
                <span class="text-xs font-extrabold text-purple-950">Southest Honor of Early</span>
              </div>
              <span class="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-200/80 text-purple-950">Permanent Honor</span>
            </div>
            <p class="text-[11px] text-purple-900/80">3 years free subscription advantage activates at 100k 1-Year buyers (${ZYNOVA_CONFIG.southestBuyersCount}/${MILESTONE_100K}). Advantage: ${advActive ? "ON" : "Pending"}.</p>
          </div>
        `);
      }

      if (cards.length === 0) {
        container.innerHTML = `<div class="py-8 text-center text-xs font-bold text-slate-400">No badges achieved</div>`;
      } else {
        container.innerHTML = cards.join("");
      }
    }

    function switchProfileSubView(tab) {
      const redeemPanel = document.getElementById("profileSubRedeem");
      const badgesPanel = document.getElementById("profileSubBadges");
      const btnRedeem = document.getElementById("btnSubRedeem");
      const btnBadges = document.getElementById("btnSubBadges");

      if (tab === "badges") {
        redeemPanel.classList.add("hidden");
        badgesPanel.classList.remove("hidden");
        btnBadges.className = "py-3 px-3 rounded-2xl bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-xs transition active:scale-95";
        btnRedeem.className = "py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-2 transition active:scale-95";
        renderEarnedBadges();
      } else {
        badgesPanel.classList.add("hidden");
        redeemPanel.classList.remove("hidden");
        btnRedeem.className = "py-3 px-3 rounded-2xl bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-xs transition active:scale-95";
        btnBadges.className = "py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold flex items-center justify-center gap-2 transition active:scale-95";
      }
    }

    function openProfilePage() {
      syncProfileUI();
      switchProfileSubView("redeem");
      document.getElementById("profilePageModal").classList.remove("hidden");
    }

    function closeProfilePage() {
      document.getElementById("profilePageModal").classList.add("hidden");
    }

    function onProfilePhotoPicked(event) {
      const file = event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        profilePhoto = reader.result;
        localStorage.setItem("zynova_profile_pfp", profilePhoto);
        syncProfileUI();
      };
      reader.readAsDataURL(file);
      event.target.value = "";
    }

    function saveProfileName() {
      const nextName = document.getElementById("profileNameInput").value.trim();
      if (!nextName) return;
      profileName = nextName;
      localStorage.setItem("zynova_profile_name", profileName);
      syncProfileUI();
    }

    function applyRedeemCode() {
      const rawCode = document.getElementById("redeemCodeInput").value.trim().toUpperCase();
      const feedback = document.getElementById("redeemFeedbackText");
      if (!rawCode) {
        feedback.innerText = "Please enter a redeem code.";
        return;
      }

      if (usedRedeemCodes.includes(rawCode)) {
        feedback.innerText = "This code has already been used on this account.";
        return;
      }

      const rule = ZYNOVA_CONFIG.REDEEM_CODES[rawCode];
      if (!rule) {
        feedback.innerText = "Invalid redeem code.";
        return;
      }

      usedRedeemCodes.push(rawCode);
      localStorage.setItem("zynova_used_redeem_codes", JSON.stringify(usedRedeemCodes));

      if (rule.days) {
        bonusMembershipDays += Number(rule.days);
        localStorage.setItem("zynova_bonus_days", String(bonusMembershipDays));
      }
      if (rule.badge === "earlybird") {
        hasEarlybirdBadge = true;
        localStorage.setItem("zynova_ach_earlybird", "true");
      }
      if (rule.badge === "southest") {
        hasSouthestBadge = true;
        localStorage.setItem("zynova_ach_southest", "true");
      }

      document.getElementById("redeemCodeInput").value = "";
      feedback.innerText = "Redeem code applied successfully.";
      syncProfileUI();
    }

    // ==================== 24-HOUR 3 CREDITS & DAILY POP-UP ====================
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
    let credits = Number(localStorage.getItem("zynova_credits") || 0);
    let lastClaimTimestamp = Number(localStorage.getItem("zynova_last_3c_claim") || 0);

    function getRemainingCooldownMs() {
      if (!lastClaimTimestamp) return 0;
      const rem = TWENTY_FOUR_HOURS_MS - (Date.now() - lastClaimTimestamp);
      return rem > 0 ? rem : 0;
    }

    function formatCooldown(ms) {
      const hrs = Math.floor(ms / (1000 * 60 * 60));
      const mins = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
      return `${hrs}h ${mins}m`;
    }

    function update24hCreditUI() {
      const rem = getRemainingCooldownMs();
      document.getElementById("creditBalanceText").innerText = `${credits} credits`;

      const pillStatus = document.getElementById("dailyPillStatus");
      const modalTimer = document.getElementById("dailyModalTimerText");
      const claimBtn = document.getElementById("claimRewardActionBtn");

      if (rem > 0) {
        const cdStr = formatCooldown(rem);
        pillStatus.innerText = cdStr;
        modalTimer.innerText = `Next reward available in ${cdStr}`;
        claimBtn.disabled = true;
        claimBtn.classList.add("opacity-50");
        claimBtn.innerText = "Already Claimed (24h)";
      } else {
        pillStatus.innerText = "Claim +3";
        modalTimer.innerText = "Available now!";
        claimBtn.disabled = false;
        claimBtn.classList.remove("opacity-50");
        claimBtn.innerText = "Claim 3 Credits";
      }
    }

    function openDailyRewardModal() {
      update24hCreditUI();
      document.getElementById("dailyRewardModal").classList.remove("hidden");
    }

    function closeDailyRewardModal() {
      document.getElementById("dailyRewardModal").classList.add("hidden");
    }

    function claim24hCredits() {
      if (getRemainingCooldownMs() > 0) {
        update24hCreditUI();
        return;
      }

      credits += 3;
      lastClaimTimestamp = Date.now();
      localStorage.setItem("zynova_credits", String(credits));
      localStorage.setItem("zynova_last_3c_claim", String(lastClaimTimestamp));
      update24hCreditUI();
      closeDailyRewardModal();
    }

    setInterval(update24hCreditUI, 30000);

    // ==================== GLOBAL PAYMENT SYSTEM ====================
    let selectedPlan = { name: "1 Month", price: "$1", theme: "Golden" };
    let projectLayoutMode = "list3";
    let projects = [];
    let activeFloatingProjectId = null;
    let pendingDeleteProjectId = null;
    let isGeneratingProject = false;

    function openPlanSelectModal() {
      document.getElementById("getPlusModal").classList.add("hidden");
      document.getElementById("planSelectModal").classList.remove("hidden");
    }

    function closePlanSelectModal() {
      document.getElementById("planSelectModal").classList.add("hidden");
    }

    function choosePlanAndOpenPayment(name, price, theme) {
      selectedPlan = { name, price, theme };
      closePlanSelectModal();
      applySelectedPlanBanner();
      document.getElementById("getPlusModal").classList.remove("hidden");
    }

    function backToPlanSelect() {
      document.getElementById("getPlusModal").classList.add("hidden");
      openPlanSelectModal();
    }

    function applySelectedPlanBanner() {
      const banner = document.getElementById("selectedPlanBanner");
      banner.classList.remove("plan-golden", "plan-diamond", "plan-purple");

      if (selectedPlan.theme === "Diamond") banner.classList.add("plan-diamond");
      else if (selectedPlan.theme === "Dark Purple") banner.classList.add("plan-purple");
      else banner.classList.add("plan-golden");

      document.getElementById("selectedPlanName").innerText = selectedPlan.name;
      document.getElementById("selectedPlanBadge").innerText = selectedPlan.theme;
      document.getElementById("selectedPlanPrice").innerText = selectedPlan.price;
      document.getElementById("globalCheckoutBtnLabel").innerText = `Continue Global Payment (${selectedPlan.price})`;

      const bankVal = ZYNOVA_CONFIG.GLOBAL_BANK_ACCOUNT && ZYNOVA_CONFIG.GLOBAL_BANK_ACCOUNT.trim()
        ? ZYNOVA_CONFIG.GLOBAL_BANK_ACCOUNT
        : "(Empty — set GLOBAL_BANK_ACCOUNT)";
      document.getElementById("globalBankInfoDisplay").innerText = bankVal;

      const link = ZYNOVA_CONFIG.GLOBAL_CHECKOUT_LINKS[selectedPlan.name];
      document.getElementById("globalCheckoutHint").innerText = link && link.trim()
        ? "Opens your global checkout link."
        : `Set GLOBAL_CHECKOUT_LINKS["${selectedPlan.name}"] to connect checkout.`;
    }

    function closeGetPlusModal() {
      document.getElementById("getPlusModal").classList.add("hidden");
    }

    function recordPlanAchievementIfEligible() {
      if (selectedPlan.name === "1 Month" && ZYNOVA_CONFIG.earlybirdBuyersCount < MILESTONE_100K) {
        ZYNOVA_CONFIG.earlybirdBuyersCount += 1;
        hasEarlybirdBadge = true;
        localStorage.setItem("zynova_ach_earlybird", "true");
      }
      if (selectedPlan.name.includes("12 Month") && ZYNOVA_CONFIG.southestBuyersCount < MILESTONE_100K) {
        ZYNOVA_CONFIG.southestBuyersCount += 1;
        hasSouthestBadge = true;
        localStorage.setItem("zynova_ach_southest", "true");
      }
      syncProfileUI();
    }

    function launchGlobalCheckout() {
      recordPlanAchievementIfEligible();
      const checkoutUrl = ZYNOVA_CONFIG.GLOBAL_CHECKOUT_LINKS[selectedPlan.name];
      if (checkoutUrl && checkoutUrl.trim()) {
        window.open(checkoutUrl, "_blank", "noopener,noreferrer");
        return;
      }
      document.getElementById("trxPopupHeading").innerText = "Global Checkout";
      document.getElementById("trxPopupDetail").innerText =
        `Plan: ${selectedPlan.name} (${selectedPlan.price} - ${selectedPlan.theme})`;
      document.getElementById("trxPopupSubtext").innerText =
        `Add GLOBAL_CHECKOUT_LINKS["${selectedPlan.name}"] and GLOBAL_BANK_ACCOUNT in ZYNOVA_CONFIG.`;
      document.getElementById("trxPopupModal").classList.remove("hidden");
    }

    function closeTrxPopup() {
      document.getElementById("trxPopupModal").classList.add("hidden");
      closeGetPlusModal();
    }

    // ==================== FLOATING DROPDOWN ====================
    function openFloatingMenu(event, projectId) {
      event.stopPropagation();
      const menu = document.getElementById("floatingProjectMenu");
      if (activeFloatingProjectId === projectId && !menu.classList.contains("hidden")) {
        closeFloatingMenu();
        return;
      }
      activeFloatingProjectId = projectId;
      const rect = event.currentTarget.getBoundingClientRect();
      menu.classList.remove("hidden");
      const menuWidth = 144;
      const leftPos = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, rect.right - menuWidth));
      const topPos = Math.min(window.innerHeight - 150, rect.bottom + 6);
      menu.style.left = `${leftPos}px`;
      menu.style.top = `${topPos}px`;
    }

    function closeFloatingMenu() {
      activeFloatingProjectId = null;
      document.getElementById("floatingProjectMenu").classList.add("hidden");
    }

    document.addEventListener("click", (e) => {
      const menu = document.getElementById("floatingProjectMenu");
      if (!menu.contains(e.target) && !e.target.closest(".proj-menu-trigger")) {
        closeFloatingMenu();
      }
    });

    function handleFloatingPreview() {
      const id = activeFloatingProjectId;
      closeFloatingMenu();
      if (id) openProjectPreview(id);
    }

    function handleFloatingDownload() {
      const id = activeFloatingProjectId;
      closeFloatingMenu();
      if (id) downloadProject(id);
    }

    function handleFloatingDelete() {
      const id = activeFloatingProjectId;
      closeFloatingMenu();
      if (id) askDeleteProject(id);
    }

    // ==================== PROJECTS ====================
    function toggleProjectLayout() {
      projectLayoutMode = projectLayoutMode === "list3" ? "box" : "list3";
      const icon = document.getElementById("layoutToggleIcon");
      const label = document.getElementById("layoutToggleLabel");
      if (projectLayoutMode === "box") {
        icon.className = "fa-solid fa-table-cells-large text-xs";
        label.innerText = "Box";
      } else {
        icon.className = "fa-solid fa-bars text-xs";
        label.innerText = "3-Line";
      }
      renderProjects();
    }

    function clearSearch() {
      document.getElementById("projectSearchInput").value = "";
      renderProjects();
    }

    function renderProjects() {
      closeFloatingMenu();
      const q = document.getElementById("projectSearchInput").value.trim().toLowerCase();
      document.getElementById("clearSearchBtn").classList.toggle("hidden", q.length === 0);

      const filtered = q
        ? projects.filter(p => p.name.toLowerCase().includes(q) || p.prompt.toLowerCase().includes(q))
        : projects;

      document.getElementById("projectCountBadge").innerText = filtered.length;
      const wrap = document.getElementById("projectsListWrap");

      if (filtered.length === 0) {
        wrap.className = "flex-1 overflow-y-auto pt-3 pb-6";
        wrap.innerHTML = `
          <div class="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center space-y-1">
            <div class="text-xs font-bold text-slate-700">${q ? `No project matching "${q}"` : "No projects yet"}</div>
            <div class="text-[11px] text-slate-400">${q ? "Try another letter or number" : "Write below and tap Start to create your first project"}</div>
          </div>`;
        return;
      }

      if (projectLayoutMode === "box") {
        wrap.className = "flex-1 overflow-y-auto pt-3 pb-6 grid grid-cols-2 gap-3 content-start";
        wrap.innerHTML = filtered.map(p => `
          <div class="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm flex flex-col justify-between min-h-[122px] anim-modal">
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="w-7 h-7 rounded-xl bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                <i class="fa-solid fa-cube text-[11px]"></i>
              </span>
              <button type="button" onclick="openFloatingMenu(event, '${p.id}')" class="proj-menu-trigger w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs transition active:scale-95">
                <i class="fa-solid fa-bars"></i>
              </button>
            </div>
            <div>
              <div class="text-xs font-extrabold text-slate-900 truncate">${p.name}</div>
              <div class="text-[11px] text-slate-500 line-clamp-2 mt-0.5">${p.prompt || "Media project"}</div>
            </div>
            <div class="text-[10px] text-slate-400 font-medium mt-2">${p.date}</div>
          </div>
        `).join("");
      } else {
        wrap.className = "flex-1 overflow-y-auto pt-3 pb-6 space-y-2.5";
        wrap.innerHTML = filtered.map(p => `
          <div class="bg-white border border-slate-200 rounded-2xl px-4 py-3 shadow-sm flex items-center justify-between gap-3 anim-modal">
            <div class="min-w-0 flex-1 space-y-0.5">
              <div class="text-xs font-extrabold text-slate-900 truncate">${p.name}</div>
              <div class="text-[11px] text-slate-600 truncate">${p.prompt || "Media project"}</div>
              <div class="text-[10px] text-slate-400 font-medium">${p.date}</div>
            </div>
            <button type="button" onclick="openFloatingMenu(event, '${p.id}')" class="proj-menu-trigger w-8 h-8 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center text-xs shrink-0 transition active:scale-95">
              <i class="fa-solid fa-bars"></i>
            </button>
          </div>
        `).join("");
      }
    }

    function openProjectPreview(id) {
      const proj = projects.find(p => p.id === id);
      if (!proj) return;
      document.getElementById("previewProjTitle").innerText = proj.name;
      document.getElementById("previewProjDate").innerText = proj.date;
      document.getElementById("previewProjPrompt").innerText = proj.prompt || "No text prompt";
      document.getElementById("previewProjResult").innerText = proj.resultText || "No AI response yet.";

      const outMediaWrap = document.getElementById("previewProjOutputMedia");
      if (proj.outputImageUrl) {
        outMediaWrap.innerHTML = `<img src="${proj.outputImageUrl}" class="w-full max-h-64 object-contain rounded-xl bg-white border border-slate-200" />`;
      } else if (proj.outputAudioUrl) {
        outMediaWrap.innerHTML = `<audio src="${proj.outputAudioUrl}" controls class="w-full h-9"></audio>`;
      } else {
        outMediaWrap.innerHTML = "";
      }

      const mediaWrap = document.getElementById("previewProjMediaList");
      mediaWrap.innerHTML = (proj.attachments || []).map(item => {
        let mediaEl = "";
        if (item.type === "photo") mediaEl = `<img src="${item.url}" class="w-full max-h-64 object-contain rounded-xl bg-slate-50" />`;
        else if (item.type === "video") mediaEl = `<video src="${item.url}" controls playsinline class="w-full max-h-64 rounded-xl bg-black"></video>`;
        else mediaEl = `<audio src="${item.url}" controls class="w-full h-9"></audio>`;
        return `<div class="border border-slate-200 rounded-2xl p-2.5 space-y-1.5"><div class="text-[11px] font-bold text-slate-700 truncate">${item.name}</div>${mediaEl}</div>`;
      }).join("");

      document.getElementById("projectPreviewModal").classList.remove("hidden");
    }

    function closeProjectPreview() {
      document.getElementById("projectPreviewModal").classList.add("hidden");
    }

    function downloadProject(id) {
      const proj = projects.find(p => p.id === id);
      if (!proj) return;
      const content = `Project: ${proj.name}\nDate: ${proj.date}\nPrompt:\n${proj.prompt}\n\nAI Result:\n${proj.resultText || ""}`;
      const blob = new Blob([content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${proj.name.replace(/\s+/g, "_")}.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    function askDeleteProject(id) {
      pendingDeleteProjectId = id;
      document.getElementById("deleteConfirmModal").classList.remove("hidden");
    }

    function closeDeleteModal() {
      pendingDeleteProjectId = null;
      document.getElementById("deleteConfirmModal").classList.add("hidden");
    }

    function confirmDeleteProject() {
      if (pendingDeleteProjectId) projects = projects.filter(p => p.id !== pendingDeleteProjectId);
      closeDeleteModal();
      renderProjects();
    }

    // ==================== ASSETS & ATTACHMENTS ====================
    let assets = [];
    let selectedIds = [];
    const visContainer = document.getElementById("visualizerBars");
    const BARS = 24;
    const barEls = [];
    for (let i = 0; i < BARS; i++) {
      const b = document.createElement("div");
      b.className = "wave-bar";
      b.style.height = "6px";
      visContainer.appendChild(b);
      barEls.push(b);
    }

    function handleBoxSlotClick() {
      if (selectedIds.length === 0) openAssetsDrawer();
      else openAttachmentsDrawer();
    }

    function openAssetsDrawer() {
      document.getElementById("attachmentsModal").classList.add("hidden");
      document.getElementById("assetsModal").classList.remove("hidden");
      renderAssetsGrid();
    }

    function closeAssetsDrawer() {
      document.getElementById("assetsModal").classList.add("hidden");
    }

    function openAttachmentsDrawer() {
      document.getElementById("assetsModal").classList.add("hidden");
      document.getElementById("attachmentsModal").classList.remove("hidden");
      renderAttachmentsStrip();
    }

    function closeAttachmentsDrawer() {
      document.getElementById("attachmentsModal").classList.add("hidden");
    }

    function blobUrlToBase64(url) {
      return fetch(url)
        .then(res => res.blob())
        .then(blob => new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            const dataUrl = String(reader.result || "");
            const base64 = dataUrl.split(",")[1] || "";
            resolve({ mimeType: blob.type || "image/jpeg", data: base64, dataUrl });
          };
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        }));
    }

    function onMediaPicked(event, type) {
      const file = event.target.files[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      const id = "asset_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6);
      assets.unshift({ id, type, name: file.name, url });
      if (!selectedIds.includes(id)) selectedIds.push(id);
      renderAssetsGrid();
      syncBoxSlotUI();
      event.target.value = "";
    }

    function toggleSelectAsset(id) {
      const idx = selectedIds.indexOf(id);
      if (idx > -1) selectedIds.splice(idx, 1);
      else selectedIds.push(id);
      renderAssetsGrid();
    }

    function renderAssetsGrid() {
      const grid = document.getElementById("assetsGrid");
      const hint = document.getElementById("emptyAssetsHint");
      document.getElementById("modalSelCount").innerText = selectedIds.length;
      if (assets.length === 0) {
        grid.innerHTML = "";
        hint.classList.remove("hidden");
        return;
      }
      hint.classList.add("hidden");
      grid.innerHTML = assets.map(item => {
        const selIndex = selectedIds.indexOf(item.id);
        const isSelected = selIndex > -1;
        let mediaThumb = item.type === "photo"
          ? `<img src="${item.url}" class="w-full h-full object-cover" />`
          : item.type === "video"
          ? `<video src="${item.url}" muted playsinline class="w-full h-full object-cover"></video>`
          : `<div class="w-full h-full bg-amber-50 flex flex-col items-center justify-center p-2 text-center"><i class="fa-solid fa-volume-high text-amber-600 text-lg mb-1"></i><span class="text-[10px] font-bold text-slate-700 truncate w-full">${item.name}</span></div>`;

        return `
          <div onclick="toggleSelectAsset('${item.id}')" class="relative aspect-square rounded-2xl overflow-hidden bg-slate-100 cursor-pointer border-2 ${isSelected ? 'border-slate-900' : 'border-transparent'}">
            ${mediaThumb}
            <span class="absolute top-1.5 right-1.5 w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center ${isSelected ? 'bg-slate-900 text-white' : 'bg-white/80 text-slate-400 border border-slate-300'}">${isSelected ? selIndex + 1 : ''}</span>
          </div>`;
      }).join("");
    }

    function applySelection() {
      syncBoxSlotUI();
      closeAssetsDrawer();
    }

    function syncBoxSlotUI() {
      const plusIcon = document.getElementById("slotPlusIcon");
      const previewWrap = document.getElementById("slotPreviewWrap");
      const thumbImg = document.getElementById("slotThumbImg");
      const thumbIcon = document.getElementById("slotThumbIcon");
      const badge = document.getElementById("slotCountBadge");

      if (selectedIds.length === 0) {
        plusIcon.classList.remove("hidden");
        previewWrap.classList.add("hidden");
        badge.classList.add("hidden");
        return;
      }
      const firstItem = assets.find(a => a.id === selectedIds[0]);
      if (!firstItem) return;
      plusIcon.classList.add("hidden");
      previewWrap.classList.remove("hidden");
      badge.classList.remove("hidden");
      badge.innerText = selectedIds.length;
      if (firstItem.type === "photo") {
        thumbImg.src = firstItem.url;
        thumbImg.classList.remove("hidden");
        thumbIcon.classList.add("hidden");
      } else {
        thumbImg.classList.add("hidden");
        thumbIcon.className = firstItem.type === "video" ? "fa-solid fa-video text-white text-base" : "fa-solid fa-volume-high text-amber-400 text-base";
      }
    }

    function renderAttachmentsStrip() {
      const strip = document.getElementById("attachmentsStrip");
      document.getElementById("attachmentsTitle").innerText = `${selectedIds.length} attachment${selectedIds.length > 1 ? 's' : ''}`;
      let html = `<button type="button" onclick="openAssetsDrawer()" class="w-16 h-16 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center shrink-0"><i class="fa-solid fa-plus text-slate-600 text-lg"></i></button>`;
      selectedIds.forEach(id => {
        const item = assets.find(a => a.id === id);
        if (!item) return;
        let inner = item.type === "photo" ? `<img src="${item.url}" class="w-full h-full object-cover" />` : item.type === "video" ? `<video src="${item.url}" muted class="w-full h-full object-cover"></video>` : `<div class="w-full h-full bg-amber-50 flex items-center justify-center"><i class="fa-solid fa-volume-high text-amber-600"></i></div>`;
        html += `<div class="relative w-16 h-16 rounded-2xl shrink-0 border border-slate-200 bg-slate-100 overflow-visible"><div onclick="inspectAttachment('${item.id}')" class="w-full h-full rounded-2xl overflow-hidden cursor-pointer">${inner}</div><button type="button" onclick="removeSingleAttachment('${item.id}')" class="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] flex items-center justify-center shadow"><i class="fa-solid fa-xmark"></i></button></div>`;
      });
      strip.innerHTML = html;
    }

    function inspectAttachment(id) {
      const item = assets.find(a => a.id === id);
      if (!item) return;
      document.getElementById("inspectorBox").classList.remove("hidden");
      document.getElementById("inspectorName").innerText = item.name;
      const media = document.getElementById("inspectorMedia");
      if (item.type === "photo") media.innerHTML = `<img src="${item.url}" class="w-full max-h-60 object-contain rounded-xl bg-white" />`;
      else if (item.type === "video") media.innerHTML = `<video src="${item.url}" controls playsinline class="w-full max-h-60 rounded-xl bg-black"></video>`;
      else media.innerHTML = `<audio src="${item.url}" controls class="w-full h-9"></audio>`;
    }

    function removeSingleAttachment(id) {
      selectedIds = selectedIds.filter(x => x !== id);
      syncBoxSlotUI();
      if (selectedIds.length === 0) closeAttachmentsDrawer();
      else renderAttachmentsStrip();
    }

    function clearAllAttachments() {
      selectedIds = [];
      syncBoxSlotUI();
      closeAttachmentsDrawer();
    }

    // ==================== LIVE VOICE RECORDER ====================
    let mediaRecorder = null, audioStream = null, animId = null, recTimerId = null, recSec = 0, paused = false, chunks = [], tempUrl = "", tempName = "";

    function animateBars() {
      if (!paused) {
        for (let i = 0; i < BARS; i++) {
          barEls[i].style.height = `${Math.floor(6 + Math.random() * 26)}px`;
        }
      }
      animId = requestAnimationFrame(animateBars);
    }

    async function openVoiceRecorderBox() {
      document.getElementById("voiceRecorderPanel").classList.remove("hidden");
      document.getElementById("recActiveControls").classList.remove("hidden");
      document.getElementById("recPreviewControls").classList.add("hidden");
      paused = false;
      recSec = 0;
      chunks = [];
      document.getElementById("recTimer").innerText = "00:00";
      clearInterval(recTimerId);
      recTimerId = setInterval(() => {
        if (!paused) {
          recSec++;
          document.getElementById("recTimer").innerText = `${String(Math.floor(recSec / 60)).padStart(2, "0")}:${String(recSec % 60).padStart(2, "0")}`;
        }
      }, 1000);
      try {
        audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorder = new MediaRecorder(audioStream);
        mediaRecorder.ondataavailable = e => { if (e.data.size > 0) chunks.push(e.data); };
        mediaRecorder.onstop = () => {
          tempUrl = URL.createObjectURL(new Blob(chunks, { type: "audio/webm" }));
          tempName = `${Date.now()}.webm`;
          showRecPreview();
        };
        mediaRecorder.start();
      } catch (e) {
        mediaRecorder = null;
      }
      cancelAnimationFrame(animId);
      animateBars();
    }

    function togglePauseRec() {
      paused = !paused;
      document.getElementById("pauseIcon").className = paused ? "fa-solid fa-play text-xs" : "fa-solid fa-pause text-xs";
      if (mediaRecorder) {
        if (paused && mediaRecorder.state === "recording") mediaRecorder.pause();
        if (!paused && mediaRecorder.state === "paused") mediaRecorder.resume();
      }
    }

    function stopRecToPreview() {
      clearInterval(recTimerId);
      cancelAnimationFrame(animId);
      if (mediaRecorder && mediaRecorder.state !== "inactive") {
        mediaRecorder.stop();
        if (audioStream) audioStream.getTracks().forEach(t => t.stop());
      } else {
        tempName = `${Date.now()}.wav`;
        tempUrl = "";
        showRecPreview();
      }
    }

    function showRecPreview() {
      document.getElementById("recActiveControls").classList.add("hidden");
      document.getElementById("recPreviewControls").classList.remove("hidden");
      document.getElementById("tempRecName").innerText = tempName;
      document.getElementById("tempRecAudio").src = tempUrl;
    }

    function deleteTempRec() {
      if (tempUrl) URL.revokeObjectURL(tempUrl);
      tempUrl = "";
      document.getElementById("voiceRecorderPanel").classList.add("hidden");
    }

    function addTempRecToAssets() {
      const id = "voice_" + Date.now();
      assets.unshift({ id, type: "voice", name: tempName, url: tempUrl });
      selectedIds.push(id);
      tempUrl = "";
      document.getElementById("voiceRecorderPanel").classList.add("hidden");
      renderAssetsGrid();
      syncBoxSlotUI();
    }

    // ==================== MULTI-API REAL AI ENGINE ====================
    async function runGeminiAI(promptText, attachedItems, onProgress) {
      const key = (ZYNOVA_CONFIG.GOOGLE_AI_STUDIO_KEY || "").trim();
      if (!key) throw new Error("GOOGLE_AI_STUDIO_KEY is empty.");
      onProgress("50%", "Calling Google AI Studio (Gemini)...");

      const parts = [];
      for (const item of attachedItems) {
        if (item.type === "photo" && item.url) {
          try {
            const img = await blobUrlToBase64(item.url);
            if (img.data) parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
          } catch (_) {}
        }
      }
      parts.push({ text: promptText || "Analyze the media and respond clearly." });

      const model = (ZYNOVA_CONFIG.MODELS.gemini || "gemini-2.5-flash").trim();
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ role: "user", parts }] })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `Gemini HTTP ${res.status}`);
      const text = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || "").join("\n").trim();
      return { resultText: text || "Empty response from Gemini." };
    }

    async function runFalAI(promptText, attachedItems, onProgress) {
      const key = (ZYNOVA_CONFIG.FAL_AI_API_KEY || "").trim();
      if (!key) throw new Error("FAL_AI_API_KEY is empty.");
      onProgress("50%", "Calling fal.ai...");

      const endpoint = (ZYNOVA_CONFIG.MODELS.falImage || "fal-ai/flux/schnell").trim();
      const body = { prompt: promptText || "High quality studio visual" };
      const firstPhoto = attachedItems.find(a => a.type === "photo");
      if (firstPhoto && firstPhoto.url) {
        const img = await blobUrlToBase64(firstPhoto.url);
        if (img.dataUrl) body.image_url = img.dataUrl;
      }

      const res = await fetch(`https://fal.run/${endpoint}`, {
        method: "POST",
        headers: {
          "Authorization": `Key ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || data?.message || `fal.ai HTTP ${res.status}`);

      const imgUrl = data?.images?.[0]?.url || data?.image?.url || "";
      return {
        resultText: imgUrl ? `Generated via fal.ai (${endpoint}).` : JSON.stringify(data).slice(0, 500),
        outputImageUrl: imgUrl
      };
    }

    async function runReplicateAI(promptText, attachedItems, onProgress) {
      const key = (ZYNOVA_CONFIG.REPLICATE_API_KEY || "").trim();
      if (!key) throw new Error("REPLICATE_API_KEY is empty.");
      onProgress("50%", "Calling Replicate...");

      const modelSlug = (ZYNOVA_CONFIG.MODELS.replicateModel || "black-forest-labs/flux-schnell").trim();
      const inputPayload = { prompt: promptText || "Enhanced visual output" };
      const firstPhoto = attachedItems.find(a => a.type === "photo");
      if (firstPhoto && firstPhoto.url) {
        const img = await blobUrlToBase64(firstPhoto.url);
        if (img.dataUrl) inputPayload.image = img.dataUrl;
      }

      const res = await fetch(`https://api.replicate.com/v1/models/${modelSlug}/predictions`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${key}`,
          "Content-Type": "application/json",
          "Prefer": "wait"
        },
        body: JSON.stringify({ input: inputPayload })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.detail || `Replicate HTTP ${res.status}`);

      const rawOut = Array.isArray(data?.output) ? data.output[0] : data?.output;
      const outUrl = typeof rawOut === "string" && rawOut.startsWith("http") ? rawOut : "";
      return {
        resultText: outUrl ? `Generated via Replicate (${modelSlug}).` : `Status: ${data?.status || "completed"}`,
        outputImageUrl: outUrl
      };
    }

    async function runElevenLabsAI(promptText, onProgress) {
      const key = (ZYNOVA_CONFIG.ELEVENLABS_API_KEY || "").trim();
      if (!key) throw new Error("ELEVENLABS_API_KEY is empty.");
      onProgress("55%", "Generating realistic voice via ElevenLabs...");

      const voiceId = (ZYNOVA_CONFIG.MODELS.elevenVoiceId || "21m00Tcm4TlvDq8ikWAM").trim();
      const modelId = (ZYNOVA_CONFIG.MODELS.elevenModel || "eleven_multilingual_v2").trim();
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`, {
        method: "POST",
        headers: {
          "xi-api-key": key,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: promptText || "Hello from Zynova AI.",
          model_id: modelId
        })
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.detail?.message || errData?.detail || `ElevenLabs HTTP ${res.status}`);
      }
      const audioBlob = await res.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      return {
        resultText: "Voice generated via ElevenLabs.",
        outputAudioUrl: audioUrl
      };
    }

    async function runOpenAI(promptText, onProgress) {
      const key = (ZYNOVA_CONFIG.OPENAI_API_KEY || "").trim();
      if (!key) throw new Error("OPENAI_API_KEY is empty.");
      onProgress("55%", "Generating image via OpenAI...");

      const res = await fetch("https://api.openai.com/v1/images/generations", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${key}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: ZYNOVA_CONFIG.MODELS.openaiImageModel || "gpt-image-1",
          prompt: promptText || "Detailed digital artwork",
          size: "1024x1024"
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error?.message || `OpenAI HTTP ${res.status}`);

      const item = data?.data?.[0] || {};
      const imgUrl = item.url || (item.b64_json ? `data:image/png;base64,${item.b64_json}` : "");
      return {
        resultText: imgUrl ? "Image generated via OpenAI." : "Completed via OpenAI.",
        outputImageUrl: imgUrl
      };
    }

    async function executeAIRequest(providerChoice, promptText, attachedItems, onProgress) {
      const lower = (promptText || "").toLowerCase();
      let target = providerChoice;

      if (providerChoice === "auto") {
        if ((lower.includes("voice") || lower.includes("tts") || lower.includes("speak")) && (ZYNOVA_CONFIG.ELEVENLABS_API_KEY || "").trim()) {
          target = "elevenlabs";
        } else if ((lower.includes("upscale") || lower.includes("enhance")) && (ZYNOVA_CONFIG.REPLICATE_API_KEY || "").trim()) {
          target = "replicate";
        } else if ((lower.includes("image") || lower.includes("photo") || lower.includes("draw")) && (ZYNOVA_CONFIG.FAL_AI_API_KEY || "").trim()) {
          target = "fal";
        } else if ((ZYNOVA_CONFIG.GOOGLE_AI_STUDIO_KEY || "").trim()) {
          target = "gemini";
        } else if ((ZYNOVA_CONFIG.FAL_AI_API_KEY || "").trim()) {
          target = "fal";
        } else if ((ZYNOVA_CONFIG.REPLICATE_API_KEY || "").trim()) {
          target = "replicate";
        } else if ((ZYNOVA_CONFIG.OPENAI_API_KEY || "").trim()) {
          target = "openai";
        } else if ((ZYNOVA_CONFIG.ELEVENLABS_API_KEY || "").trim()) {
          target = "elevenlabs";
        } else {
          return {
            resultText: "No API key configured yet. Add any of your keys in ZYNOVA_CONFIG (lines 548–552)."
          };
        }
      }

      if (target === "gemini") return runGeminiAI(promptText, attachedItems, onProgress);
      if (target === "fal") return runFalAI(promptText, attachedItems, onProgress);
      if (target === "replicate") return runReplicateAI(promptText, attachedItems, onProgress);
      if (target === "elevenlabs") return runElevenLabsAI(promptText, onProgress);
      if (target === "openai") return runOpenAI(promptText, onProgress);
      throw new Error("Unsupported AI provider.");
    }

    async function startGeneration() {
      if (isGeneratingProject) return;
      const box = document.getElementById("promptBox");
      const prompt = box.value.trim();
      if (!prompt && selectedIds.length === 0) return;

      isGeneratingProject = true;
      const startBtn = document.getElementById("startBtn");
      const startBtnText = document.getElementById("startBtnText");
      startBtn.disabled = true;
      startBtnText.innerText = "Loading...";

      const providerChoice = document.getElementById("aiProviderSelect").value;
      const attachedItems = selectedIds.map(id => assets.find(a => a.id === id)).filter(Boolean);
      const nextNum = projects.length + 1;

      const stepEl = document.getElementById("aiLoadingStepText");
      const barEl = document.getElementById("aiLoadingBar");
      const hintEl = document.getElementById("aiApiKeyHintText");

      hintEl.innerText = `Mode: ${providerChoice.toUpperCase()} • Real API Pipeline`;
      stepEl.innerText = "Preparing request...";
      barEl.style.width = "20%";
      document.getElementById("aiLoadingModal").classList.remove("hidden");

      let out = { resultText: "" };
      try {
        out = await executeAIRequest(providerChoice, prompt, attachedItems, (pct, msg) => {
          barEl.style.width = pct;
          stepEl.innerText = msg;
        });
        barEl.style.width = "100%";
        stepEl.innerText = "Done!";
      } catch (err) {
        out = { resultText: `AI Request Failed: ${err.message || "Unknown error"}` };
      }

      document.getElementById("aiLoadingModal").classList.add("hidden");

      const createdProject = {
        id: "p_" + Date.now(),
        name: prompt ? prompt.slice(0, 32) : `Project ${nextNum}`,
        prompt: prompt || `${attachedItems.length} attachment(s)`,
        attachments: attachedItems,
        resultText: out.resultText || "",
        outputImageUrl: out.outputImageUrl || "",
        outputAudioUrl: out.outputAudioUrl || "",
        date: "Just now"
      };

      projects.unshift(createdProject);
      box.value = "";
      renderProjects();
      openProjectPreview(createdProject.id);

      isGeneratingProject = false;
      startBtn.disabled = false;
      startBtnText.innerText = "Start";
    }

    // ==================== INITIALIZATION ====================
    if (isLoggedIn) {
      document.getElementById("loginStatusText").innerText =
        localStorage.getItem("zynova_login_label") || "Signed in";
      if (localStorage.getItem("zynova_is_admin") === "true") {
        document.getElementById("adminBadge").classList.remove("hidden");
      }
    }

    syncProfileUI();
    update24hCreditUI();
    renderProjects();
    openDailyRewardModal();
  </script>
</body>
</html>
