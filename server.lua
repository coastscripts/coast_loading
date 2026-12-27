local news = {}

AddEventHandler('playerConnecting', function(name, _, deferrals)
    deferrals.handover({
        coast = {
            name = name,
            news = news,
            online = GetNumPlayerIndices(),
            slots = GetConvarInt('sv_maxclients', 48),
        },
    })
end)

local token = GetConvar('coast_loading_token', '')
local channel = GetConvar('coast_loading_channel', '')

if token ~= '' and channel ~= '' then
    CreateThread(function()
        while true do
            PerformHttpRequest(('https://discord.com/api/v10/channels/%s/messages?limit=6'):format(channel), function(status, body)
                if status ~= 200 then
                    return print(('Discord: %s'):format(status))
                end
                local list = {}
                for _, message in ipairs(json.decode(body) or {}) do
                    if message.content and message.content ~= '' then
                        local file = message.attachments and message.attachments[1]
                        local image = file and (file.content_type or ''):find('^image/') and file.url or nil
                        list[#list + 1] = { text = message.content, date = message.timestamp:sub(1, 10), image = image }
                    end
                end
                news = list
            end, 'GET', '', { Authorization = 'Bot ' .. token })
            Wait(300000)
        end
    end)
end
