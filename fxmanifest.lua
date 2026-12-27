fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'coast_loading'
author 'Coast Scripts'
description 'Loading screen'
version '1.0.1'

client_script 'client.lua'
server_script 'server.lua'

loadscreen 'web/index.html'
loadscreen_cursor 'yes'
loadscreen_manual_shutdown 'yes'

files {
    'config.js',
    'web/index.html',
    'web/*.css',
    'web/*.js',
    'web/fonts/*',
    'web/img/*',
    'web/music/*',
}
