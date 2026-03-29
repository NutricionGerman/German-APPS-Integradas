/**
 * js/calculator.js
 * Módulo independiente para la Calculadora de Discos.
 * Se auto-inyecta en el DOM al cargar.
 */

const PlateCalculator = {
    // Configuración: Discos disponibles (Sin 25kg)
    AVAILABLE_PLATES: [20, 10, 5, 2.5, 1.25],

    // 1. Inyectar el HTML del modal en el cuerpo del documento
    init: function () {
        if (document.getElementById('plateCalcModal')) return; // Evitar duplicados

        const modalHTML = `
        <div id="plateCalcModal" class="fixed inset-0 items-center justify-center hidden modal-overlay z-[80]" onclick="PlateCalculator.close()">
            <div class="w-full max-w-[420px] bg-[#141517] border border-white/5 rounded-xl shadow-2xl overflow-hidden relative mx-4" onclick="event.stopPropagation()">
                
                <!-- Header -->
                <div class="px-6 pt-6 pb-4 flex justify-between items-center border-b border-white/5">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-lg bg-[#5E6AD2]/10 flex items-center justify-center text-[#5E6AD2] border border-[#5E6AD2]/20">
                            <i class="fas fa-dumbbell text-sm"></i>
                        </div>
                        <div>
                            <h2 class="text-[15px] font-semibold text-white leading-tight">Calculadora de Carga</h2>
                            <p class="text-[11px] text-[#8A8F98]">Discos: 20, 10, 5, 2.5, 1.25</p>
                        </div>
                    </div>
                    <button class="text-[#8A8F98] hover:text-white transition-colors" onclick="PlateCalculator.close()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <!-- Body -->
                <div class="p-6 space-y-6">
                    <!-- Inputs -->
                    <div class="grid grid-cols-2 gap-4">
                        <div class="group">
                            <label class="block text-[11px] font-medium text-[#8A8F98] mb-1.5 uppercase tracking-wide">Peso Objetivo</label>
                            <div class="relative">
                                <input type="number" id="calcTargetWeight" value="60" step="1.25" 
                                    class="linear-input-calc w-full rounded-lg px-3 py-2.5 text-sm font-semibold pl-3 pr-8"
                                    oninput="PlateCalculator.calculate()">
                                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#5F626C] font-medium pointer-events-none">kg</span>
                            </div>
                        </div>
                        <div>
                            <label class="block text-[11px] font-medium text-[#8A8F98] mb-1.5 uppercase tracking-wide">Barra</label>
                            <div class="relative">
                                <select id="calcBarWeight" onchange="PlateCalculator.calculate()" 
                                    class="linear-input-calc w-full rounded-lg px-3 py-2.5 text-sm font-medium appearance-none cursor-pointer">
                                    <option value="20">20 kg</option>
                                    <option value="15">15 kg</option>
                                    <option value="10">10 kg</option>
                                </select>
                                <i class="fas fa-chevron-down absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#5F626C] pointer-events-none"></i>
                            </div>
                        </div>
                    </div>

                    <!-- Visualización Barra -->
                    <div class="relative w-full h-32 bg-[#0F0F10] rounded-lg border border-white/5 flex items-center px-0 overflow-hidden shadow-inner">
                        <div class="calc-bar-sleeve"></div>
                        <div class="calc-bar-collar"></div>
                        <div id="calcPlatesContainer" class="flex items-center z-10 pl-3.5 h-full relative"></div>
                    </div>

                    <!-- Resultados Texto -->
                    <div class="space-y-3">
                        <div class="flex items-center justify-between text-xs">
                            <span class="text-[#8A8F98]">Por lado:</span>
                            <span id="calcPlatesWeightSide" class="text-white font-mono">0 kg</span>
                        </div>
                        <div id="calcTextResult" class="flex flex-wrap gap-2"></div>
                    </div>
                </div>
                
                <!-- Footer Info -->
                <div class="bg-[#191A1D] px-6 py-3 border-t border-white/5 flex justify-between items-center">
                    <span class="text-[10px] text-[#5F626C]">Linear Gym System</span>
                    <div class="flex items-center gap-2">
                         <span class="text-[10px] text-[#8A8F98]">Total:</span>
                         <span id="calcPlateWeightTotal" class="text-xs font-bold text-[#5E6AD2]">0 kg</span>
                    </div>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    open: function () {
        // Asegurar que el modal existe (lazy load)
        if (!document.getElementById('plateCalcModal')) this.init();

        // Intentar leer el peso del input principal
        const mainInput = document.getElementById('planImportadoSerieKg');
        const calcInput = document.getElementById('calcTargetWeight');

        if (mainInput && calcInput && mainInput.value) {
            calcInput.value = mainInput.value;
        }

        const modal = document.getElementById('plateCalcModal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        this.calculate();
    },

    close: function () {
        const modal = document.getElementById('plateCalcModal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    },

    calculate: function () {
        const targetInput = document.getElementById('calcTargetWeight');
        const barInput = document.getElementById('calcBarWeight');
        if (!targetInput) return;

        const target = parseFloat(targetInput.value) || 0;
        const bar = parseFloat(barInput.value) || 20;

        const container = document.getElementById('calcPlatesContainer');
        const textResult = document.getElementById('calcTextResult');
        const weightTotalDisplay = document.getElementById('calcPlateWeightTotal');
        const weightSideDisplay = document.getElementById('calcPlatesWeightSide');

        container.innerHTML = '';
        textResult.innerHTML = '';

        if (target < bar) {
            textResult.innerHTML = '<span class="text-[11px] text-[#5F626C] italic">Peso menor que la barra.</span>';
            if (weightTotalDisplay) weightTotalDisplay.textContent = "0 kg";
            if (weightSideDisplay) weightSideDisplay.textContent = "0 kg";
            return;
        }

        let remainingWeight = (target - bar) / 2;
        const weightPerSide = remainingWeight;
        let platesToLoad = [];

        this.AVAILABLE_PLATES.forEach(plate => {
            while (remainingWeight >= plate) {
                platesToLoad.push(plate);
                remainingWeight -= plate;
                remainingWeight = Math.round(remainingWeight * 100) / 100;
            }
        });

        // Visualización
        if (platesToLoad.length === 0 && target === bar) {
            textResult.innerHTML = '<span class="text-[11px] text-[#5F626C]">Barra vacía</span>';
        } else {
            platesToLoad.forEach(plate => {
                const div = document.createElement('div');
                const cssClass = `plate-${plate.toString().replace('.', '_')}`;
                div.className = `plate ${cssClass}`;
                div.innerHTML = plate >= 5 ? `<span>${plate}</span>` : '';
                container.appendChild(div);
            });
        }

        // Tags Texto
        const counts = {};
        platesToLoad.forEach(x => { counts[x] = (counts[x] || 0) + 1; });

        if (platesToLoad.length > 0) {
            Object.entries(counts).forEach(([weight, count]) => {
                const tag = document.createElement('div');
                tag.className = "flex items-center bg-[#24252A] border border-white/5 rounded px-2 py-1 gap-2";
                tag.innerHTML = `
                    <span class="text-[11px] font-bold text-white">${count}</span>
                    <span class="text-[10px] text-[#8A8F98]">x</span>
                    <span class="text-[11px] font-medium text-[#D1D5DB]">${weight}kg</span>
                `;
                textResult.appendChild(tag);
            });
        }

        // Advertencia sobrante
        if (remainingWeight > 0) {
            const warning = document.createElement('div');
            warning.className = "w-full text-[10px] text-orange-400/80 mt-1 flex items-center gap-1";
            warning.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Faltan ${remainingWeight}kg por lado`;
            textResult.appendChild(warning);
        }

        if (weightSideDisplay) weightSideDisplay.textContent = weightPerSide + " kg";
        if (weightTotalDisplay) weightTotalDisplay.textContent = (weightPerSide * 2) + " kg";
    }
};

// Auto-inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    PlateCalculator.init();
});
