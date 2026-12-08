const STORAGE_KEYS = {
    VISITS: 'gercep_lur_visits_v1',
    SETTINGS: 'gercep_lur_settings_v1'
};

const AppStorage = {
    getVisits() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.VISITS)) || [];
        } catch (e) {
            return [];
        }
    },
    saveVisit(visitItem) {
        const list = this.getVisits();
        list.unshift(visitItem);
        localStorage.setItem(STORAGE_KEYS.VISITS, JSON.stringify(list));
    },
    deleteVisit(index) {
        const list = this.getVisits();
        list.splice(index, 1);
        localStorage.setItem(STORAGE_KEYS.VISITS, JSON.stringify(list));
    },
    clearVisits() {
        localStorage.removeItem(STORAGE_KEYS.VISITS);
    },
    getSettings() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS)) || {
                namaPetugas: '',
                jabatan: 'ARRO Palembang',
                tampilkanKoordinat: true
            };
        } catch (e) {
            return {};
        }
    },
    saveSettings(settingsObj) {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settingsObj));
    }
};