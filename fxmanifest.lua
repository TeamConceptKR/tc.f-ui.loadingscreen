fx_version 'cerulean'
game 'gta5'

name 'tc.f-ui.loadingscreen'
description 'Unified loading screen leveraging BDUK primitives before player spawn.'
author 'TeamConceptKR'
version '0.1.0'

-- Core dependency to ensure BDUK is loaded for NUI bridge reuse
dependency 'tc.d-core.interfacebuilder'

loadscreen 'ui/index.html'
-- loadscreen_manual_shutdown 'yes'

files {
    'ui/index.html',
    'ui/js/*.js',
    'ui/css/*.css',
    'ui/assets/**/*'
}

client_scripts {
    'client/init.lua'
}

shared_scripts {
    'shared/config.lua'
}
