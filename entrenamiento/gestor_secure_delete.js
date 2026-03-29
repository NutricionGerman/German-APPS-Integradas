
// ===== SECURE DELETE LOGIC =====
let secureDeleteExpectedCode = "";

function openSecureDeleteModal() {
    const modal = document.getElementById('secureDeleteModal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        generateSecureDeleteCode();
        document.getElementById('secureDeleteInput').value = '';
        validateSecureDeleteInput();
    }
}

function closeSecureDeleteModal() {
    const modal = document.getElementById('secureDeleteModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function generateSecureDeleteCode() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    secureDeleteExpectedCode = code;
    const display = document.getElementById('secureDeleteCodeDisplay');
    if (display) display.textContent = code;
}

function validateSecureDeleteInput() {
    const input = document.getElementById('secureDeleteInput');
    const btn = document.getElementById('btnConfirmSecureDelete');
    if (input && btn) {
        if (input.value.toUpperCase().trim() === secureDeleteExpectedCode) {
            btn.disabled = false;
            btn.classList.remove('bg-red-600/50', 'cursor-not-allowed');
            btn.classList.add('bg-red-600', 'hover:bg-red-500', 'shadow-red-500/30', 'animate-pulse');
        } else {
            btn.disabled = true;
            btn.classList.add('bg-red-600/50', 'cursor-not-allowed');
            btn.classList.remove('bg-red-600', 'hover:bg-red-500', 'shadow-red-500/30', 'animate-pulse');
        }
    }
}

function executeSecureDelete() {
    const input = document.getElementById('secureDeleteInput');
    if (input.value.toUpperCase().trim() !== secureDeleteExpectedCode) {
        alert("Código incorrecto.");
        return;
    }

    // Optional Backup
    const backupCheckbox = document.getElementById('secureBackupCheckbox');
    if (backupCheckbox && backupCheckbox.checked) {
        exportAllData();
        // Allow a moment for download to start (simple confirmation)
        if (!confirm("Se ha iniciado la descarga de tu respaldo. ¿Estás listo para borrar todos los datos permanentemente?")) {
            return;
        }
    }

    // WIPE DATA
    localStorage.removeItem('rmTrackerExercises');
    localStorage.removeItem('rmTrackerCycles');
    localStorage.removeItem('gestorRutinaState');
    localStorage.removeItem('appData'); // Just in case

    // Also clear in-memory state
    appData = { exercises: [], cycles: [] };
    gestorRutinaState = { planImportado: null, semanaActualPlan: 0, progresoEjerciciosPlan: {} };

    closeSecureDeleteModal();
    alert("Todos los datos han sido eliminados correctamente. La aplicación se reiniciará.");
    window.location.reload();
}
