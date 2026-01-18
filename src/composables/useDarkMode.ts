import { ref, watch } from 'vue';

// Global state - shared across all components
const isDarkMode = ref(false);
let initialized = false;

export function useDarkMode() {
    const initDarkMode = () => {
        if (initialized) return;

        const savedMode = localStorage.getItem('darkMode');
        isDarkMode.value = savedMode === 'true';
        applyDarkMode();
        initialized = true;
    };

    const applyDarkMode = () => {
        if (isDarkMode.value) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    };

    const toggleDarkMode = () => {
        isDarkMode.value = !isDarkMode.value;
        localStorage.setItem('darkMode', isDarkMode.value.toString());
        applyDarkMode();
    };

    const setDarkMode = (value: boolean) => {
        isDarkMode.value = value;
        localStorage.setItem('darkMode', value.toString());
        applyDarkMode();
    };

    // Watch for changes and apply
    watch(isDarkMode, () => {
        localStorage.setItem('darkMode', isDarkMode.value.toString());
        applyDarkMode();
    });

    // Auto-initialize on first use
    if (!initialized) {
        initDarkMode();
    }

    return {
        isDarkMode,
        toggleDarkMode,
        setDarkMode,
        initDarkMode
    };
}
