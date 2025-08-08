local cfg = require 'shared.config'
local loading_done = false
local nui_ready = false
local start_time = GetGameTimer()

-- 수신: 로딩스크린 NUI 로드 완료 ping
RegisterNUICallback('ls:ready', function(_, cb)
    nui_ready = true
    if cfg.debug then print('[LOADSCREEN] NUI ready signal received') end
    cb(true)
end)

-- 수신: 플레이어 스폰(또는 프레임워크 준비) 완료 이벤트 후 호출될 함수 예시
local function finish_loading_screen()
    if loading_done then return end
    local elapsed = GetGameTimer() - start_time
    local wait_extra = 0
    if elapsed < cfg.min_show_time then
        wait_extra = cfg.min_show_time - elapsed
    end
    if wait_extra > 0 then
        Wait(wait_extra)
    end
    loading_done = true
    if cfg.debug then print('[LOADSCREEN] Shutting down NUI loadscreen') end
    ShutdownLoadingScreen() -- FiveM native
    ShutdownLoadingScreenNui()
end

-- 프레임워크 준비 감지 (예: ESX/QB ready 이벤트 훅 자리)
CreateThread(function()
    -- Placeholder: 실제 프레임워크 ready export/이벤트로 교체
    while not nui_ready do Wait(100) end
    if cfg.debug then print('[LOADSCREEN] Simulate framework init ...') end
    Wait(2000) -- 모의 초기화 지연
    finish_loading_screen()
end)

-- BDUK UI 기능 프리뷰/프리로드: 로딩 중 간단한 progress circle 사용 예시
CreateThread(function()
    local prog = 0
    while not loading_done do
        SendNUIMessage({ func = 'ls:update_progress', payload = { value = prog } })
        prog = prog + 5
        if prog > 100 then prog = 0 end
        Wait(500)
    end
end)
