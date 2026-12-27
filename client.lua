local config = LoadResourceFile(GetCurrentResourceName(), 'config.js') or ''
local press = config:match('PressToEnter:%s*(%a+)') ~= 'false'
local wait = press and (tonumber(config:match('AutoEnter:%s*(%d+)')) or 30) or 0
local entered = false

RegisterNUICallback('enter', function(_, cb)
    entered = true
    cb('ok')
end)

CreateThread(function()
    while not NetworkIsSessionStarted() do Wait(100) end
    SendLoadingScreenMessage(json.encode({ eventName = 'ready' }))

    local limit = GetGameTimer() + wait * 1000
    while not entered and GetGameTimer() < limit do Wait(50) end

    SendLoadingScreenMessage(json.encode({ eventName = 'leave' }))
    Wait(1200)
    ShutdownLoadingScreenNui()
end)
