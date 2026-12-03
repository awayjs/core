import { ConfigManager } from './managers/ConfigManager';

export interface ICoreSettings {
    ENABLE_POSITION_CACHING: boolean;
}

export const Settings: ICoreSettings = ConfigManager.instance.addStore('core', {
    ENABLE_POSITION_CACHING: true
});