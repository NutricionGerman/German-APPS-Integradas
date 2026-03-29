
const startDateInput = document.getElementById('start-date-input');
const toggleLockStartDateBtn = document.getElementById('toggle-lock-start-date');
const lockIcon = document.getElementById('lock-icon');

const zoomChartBtn = document.getElementById('zoom-chart-btn');
const zoomChartIcon = document.getElementById('zoom-chart-icon');
const zoomChartText = document.getElementById('zoom-chart-text');

const filterPhotosBtn = document.getElementById('filter-photos-btn');
const filterPhotosIcon = document.getElementById('filter-photos-icon');
const filterPhotosText = document.getElementById('filter-photos-text');

const toggleViewBtn = document.getElementById('toggle-view-btn');
const toggleViewIcon = document.getElementById('toggle-view-icon');
const toggleViewText = document.getElementById('toggle-view-text');

const toggleChangeChartBtn = document.getElementById('toggle-change-chart-btn');
const toggleChangeChartIcon = document.getElementById('toggle-change-chart-icon');
const toggleChangeChartText = document.getElementById('toggle-change-chart-text');

const weeklyChangeChartContainer = document.getElementById('weekly-change-chart-container');
const [closeGoalModalBtn, cancelGoalBtn, saveGoalBtn] =
    [document.getElementById('closeGoalModal'), document.getElementById('cancelGoalBtn'), document.getElementById('saveGoalBtn')];
const [closeEntryModalBtn, cancelEntryBtn, saveEntryBtn] =
    [document.getElementById('closeEntryModal'), document.getElementById('cancelEntryBtn'), document.getElementById('saveEntryBtn')];
const [closeHistoryModalBtn, closeInterventionModal, closeGalleryModalBtn, closeSettingsModalBtn] =
    [document.getElementById('closeHistoryModal'), document.getElementById('closeInterventionModal'), document.getElementById('closeGalleryModal'), document.getElementById('closeSettingsModal')];
const entryModalTitle = document.getElementById('entry-modal-title');
const contactCoachBtn = document.getElementById('contactCoachBtn');
const copySuccessMsg = document.getElementById('copy-success-msg');
const [initialWeightInput, targetWeightInput, targetWeeksInput, targetDateInput, targetLossDisplay] =
    [document.getElementById('initial-weight'), document.getElementById('target-weight'), document.getElementById('target-weeks'), document.getElementById('target-date'), document.getElementById('target-loss-display')];
const [presetSaludBtn, presetDefinicionBtn, presetMinicutBtn, presetVolumenLentoBtn, presetVolumenModBtn] =
    [document.getElementById('preset-salud'), document.getElementById('preset-definicion'), document.getElementById('preset-minicut'), document.getElementById('preset-volumen-lento'), document.getElementById('preset-volumen-mod')];

const [dailyWeightInput, dailyBodyfatInput, dailyMuscleInput, dailyNotesInput] =
    [document.getElementById('daily-weight'), document.getElementById('daily-bodyfat'), document.getElementById('daily-muscle'), document.getElementById('daily-notes')];
const [dailyWaistInput, dailySkinfoldsInput] =
    [document.getElementById('daily-waist'), document.getElementById('daily-skinfolds')];
const dailyCaloriesInput = document.getElementById('daily-calories'); // New Input Reference

// Gallery Elements
const [galleryImage, galleryDate, galleryWeight, galleryBodyfat, galleryWaist, galleryCounter, gallerySlider, galleryPrevBtn, galleryNextBtn, galleryNoData] =
    [document.getElementById('gallery-image'), document.getElementById('gallery-date'), document.getElementById('gallery-weight'), document.getElementById('gallery-bodyfat'), document.getElementById('gallery-waist'), document.getElementById('gallery-counter'), document.getElementById('gallery-slider'), document.getElementById('gallery-prev'), document.getElementById('gallery-next'), document.getElementById('gallery-no-data')];

// API Key Elements
const apiKeyInput = document.getElementById('imgbb-api-key');
const saveApiKeyBtn = document.getElementById('saveApiKeyBtn');
const apiKeyStatus = document.getElementById('api-key-status');

// Multi-angle photo inputs
const anglePhotos = {
    frente: document.getElementById('daily-photo-frente'),
    espalda: document.getElementById('daily-photo-espalda'),
    perfil: document.getElementById('daily-photo-perfil')
};

// New Download Button
const downloadWeeklyChartBtn = document.getElementById('download-weekly-chart-btn');

const presetBtns = document.querySelectorAll('.preset-btn');
const [weightRateMinSlider, weightRateMaxSlider] =
    [document.getElementById('weight-rate-min'), document.getElementById('weight-rate-max')];
const [rateValueMinSpan, rateValueMaxSpan] =
    [document.getElementById('rate-value-min'), document.getElementById('rate-value-max')];
const calorieEl = document.getElementById('calorie-recommendation');
const weeklyRateEl = document.getElementById('calculated-weekly-rate');
const progressBarFill = document.getElementById('weight-progress-bar-fill');
const progressBarRunner = document.getElementById('weight-progress-bar-runner');
const progressBarPercentage = document.getElementById('weight-progress-bar-percentage');
const exportDataBtn = document.getElementById('exportDataBtn');
const importDataInput = document.getElementById('importDataInput');
