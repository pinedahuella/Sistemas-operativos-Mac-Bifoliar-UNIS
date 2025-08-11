import { flipCard, closeWindow, createModernWindow, createClassicWindow } from './ui.js';
import { setupDraggableElements } from './drag.js';
import { setupDesktopIcons } from './dock.js';

document.addEventListener('DOMContentLoaded', () => {
    // Expose functions to the global scope for onclick attributes in HTML
    window.flipCard = flipCard;
    window.closeWindow = closeWindow;

    // Dynamically create application windows
    const appWindowsContainer = document.getElementById('appWindowsContainer');

    // Classic Windows (already in HTML, but timeline now uses createClassicWindow)
    // The timeline window is still in index.html, but its display is managed by the closeWindow function.
    // Future classic windows can be created dynamically.

    // Modern Windows
    createModernWindow(
        'bootWindow',
        '🧠 Proceso de Arranque',
        `<div style="background: linear-gradient(135deg, rgba(255,107,107,0.15), rgba(78,205,196,0.15)); padding: 20px; border-radius: 20px; margin-bottom: 16px; border: 1px solid rgba(255,107,107,0.2);">
            <h4 style="color: #FF6B6B; margin-bottom: 16px; font-size: 16px; display: flex; align-items: center; gap: 8px;">
                ⚡ Pasos de arranque (en primera persona)
            </h4>
            <div class="boot-steps">
                <div class="boot-step" style="background: linear-gradient(90deg, rgba(255,107,107,0.1), rgba(255,107,107,0.05)); border-left-color: #FF6B6B;">
                    <strong style="color: #FF6B6B;">1. Encendido</strong> — Cuando me enciendes, el firmware despierta el hardware y verifica los componentes básicos.
                </div>
                <div class="boot-step" style="background: linear-gradient(90deg, rgba(255,149,0,0.1), rgba(255,149,0,0.05)); border-left-color: #FF9500;">
                    <strong style="color: #FF9500;">2. POST</strong> — Se realizan pruebas básicas para asegurar que la memoria y los componentes responden correctamente.
                </div>
                <div class="boot-step" style="background: linear-gradient(90deg, rgba(255,204,0,0.1), rgba(255,204,0,0.05)); border-left-color: #FFCC00;">
                    <strong style="color: #FFCC00;">3. Boot Manager</strong> — El gestor de arranque localiza el volumen correcto donde estoy instalado.
                </div>
                <div class="boot-step" style="background: linear-gradient(90deg, rgba(52,199,89,0.1), rgba(52,199,89,0.05)); border-left-color: #34C759;">
                    <strong style="color: #34C759;">4. Carga del kernel (XNU)</strong> — Mi núcleo se carga y toma control del sistema.
                </div>
                <div class="boot-step" style="background: linear-gradient(90deg, rgba(0,122,255,0.1), rgba(0,122,255,0.05)); border-left-color: #007AFF;">
                    <strong style="color: #007AFF;">5. Kexts y servicios</strong> — Activo controladores y servicios necesarios para el hardware específico.
                </div>
                <div class="boot-step" style="background: linear-gradient(90deg, rgba(88,86,214,0.1), rgba(88,86,214,0.05)); border-left-color: #5856D6;">
                    <strong style="color: #5856D6;">6. Login y sesión</strong> — Finalmente muestro la pantalla de inicio y tu escritorio está listo.
                </div>
            </div>
            <div style="background: rgba(255,255,255,0.3); padding: 12px; border-radius: 12px; margin-top: 16px; font-size: 12px; color: #333;">
                ⏱️ <strong>Tiempo total:</strong> ~30-60 segundos en un Mac moderno con SSD
            </div>
        </div>`,
        'modernDesktop',
        { top: '60px', left: '180px' },
        { width: '420px', height: '380px' },
        true
    );

    createModernWindow(
        'creativeWindow',
        '🎨 Creative Suite',
        `<div style="background: linear-gradient(135deg, rgba(102,126,234,0.15), rgba(118,75,162,0.15)); padding: 20px; border-radius: 20px; border: 1px solid rgba(102,126,234,0.2);">
            <h4 style="color: #667eea; margin-bottom: 16px; font-size: 16px; display: flex; align-items: center; gap: 8px;">
                ✨ Suite Creativa Profesional
            </h4>
            
            <div class="image-placeholder" style="width: 100%; height: 140px; border-radius: 16px; margin-bottom: 16px; background-image: url('creative_suite_placeholder.png');">
            </div>
            
            <div style="background: rgba(255,255,255,0.2); padding: 16px; border-radius: 12px; margin-bottom: 12px;">
                <p style="text-align: center; color: #667eea; font-style: italic; font-size: 14px; line-height: 1.5; margin-bottom: 12px;">
                    Herramientas creativas integradas para diseño, edición y producción multimedia
                </p>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px;">
                    <div style="background: rgba(255,255,255,0.2); padding: 8px; border-radius: 8px; font-size: 12px; text-align: center;">
                        🎨 <strong>Photoshop</strong>
                    </div>
                    <div style="background: rgba(255,255,255,0.2); padding: 8px; border-radius: 8px; font-size: 12px; text-align: center;">
                        🎬 <strong>Premiere</strong>
                    </div>
                    <div style="background: rgba(255,255,255,0.2); padding: 8px; border-radius: 8px; font-size: 12px; text-align: center;">
                        ✨ <strong>After Effects</strong>
                    </div>
                    <div style="background: rgba(255,255,255,0.2); padding: 8px; border-radius: 8px; font-size: 12px; text-align: center;">
                        📐 <strong>Illustrator</strong>
                    </div>
                </div>
            </div>
        </div>`,
        'modernDesktop',
        { top: '90px', left: '160px' },
        { width: '380px', height: '320px' },
        true
    );

    createModernWindow(
        'spotlightWindow',
        '🔍 Spotlight',
        `<div class="image-placeholder" style="width: 100%; height: 80px; background-image: url('spotlight_screenshot.png'); border-radius: 8px; margin-bottom: 12px;">
        </div>
        <p>Búsqueda universal instantánea en todo el sistema.</p>`,
        'modernDesktop',
        { top: '150px', left: '200px' },
        { width: '280px', height: '180px' }
    );

    createModernWindow(
        'mailWindow',
        '📧 Mail',
        `<div class="image-placeholder" style="width: 100%; height: 80px; background-image: url('mail_screenshot.png'); border-radius: 8px; margin-bottom: 12px;">
        </div>
        <p>Cliente de correo integrado con sincronización iCloud.</p>`,
        'modernDesktop',
        { top: '180px', left: '220px' },
        { width: '280px', height: '180px' }
    );

    createModernWindow(
        'safariWindow',
        '🌐 Safari',
        `<div class="image-placeholder" style="width: 100%; height: 80px; background-image: url('safari_screenshot.png'); border-radius: 8px; margin-bottom: 12px;">
        </div>
        <p>Navegador web optimizado para privacidad y rendimiento.</p>`,
        'modernDesktop',
        { top: '210px', left: '240px' },
        { width: '280px', height: '180px' }
    );

    createModernWindow(
        'pagesWindow',
        '📝 Pages',
        `<div class="image-placeholder" style="width: 100%; height: 80px; background-image: url('pages_screenshot.png'); border-radius: 8px; margin-bottom: 12px;">
        </div>
        <p>Procesador de textos y maquetación profesional.</p>`,
        'modernDesktop',
        { top: '240px', left: '260px' },
        { width: '280px', height: '180px' }
    );

    createModernWindow(
        'facetimeWindow',
        '📹 FaceTime',
        `<div class="image-placeholder" style="width: 100%; height: 80px; background-image: url('facetime_screenshot.png'); border-radius: 8px; margin-bottom: 12px;">
        </div>
        <p>Videollamadas de alta calidad entre dispositivos Apple.</p>`,
        'modernDesktop',
        { top: '270px', left: '280px' },
        { width: '280px', height: '180px' }
    );

    createModernWindow(
        'trashWindow',
        '🗑️ Papelera',
        `<div class="image-placeholder" style="width: 100%; height: 80px; background-image: url('trash_screenshot.png'); border-radius: 8px; margin-bottom: 12px;">
        </div>
        <p>Gestión segura de archivos eliminados.</p>`,
        'modernDesktop',
        { top: '300px', left: '300px' },
        { width: '280px', height: '180px' }
    );

    // Concept content data
    const classicConcepts = {
        'bootromConcept': {
            title: '💾 BootROM',
            description: 'La <strong>BootROM</strong> es un firmware inmutable que contiene el <strong>POST</strong> y el código esencial para iniciar el gestor de arranque de macOS.'
        },
        'postConcept': {
            title: '✅ POST',
            description: 'El <strong>POST</strong> (Power-On Self-Test) realiza pruebas de diagnóstico al encender, verificando que los componentes esenciales del Mac funcionen correctamente.'
        },
        'firmwareConcept': {
            title: '⚙️ Firmware',
            description: 'El <strong>Firmware</strong> es el primer "código" que se ejecuta al encender la máquina. Es el software de bajo nivel que inicia y controla el hardware antes de que macOS cargue.'
        }
    };

    const modernConcepts = {
        'unixConcept': {
            title: '🐧 UNIX y Darwin',
            description: 'Desde <strong>Mac OS X (2001)</strong>, el sistema operativo de Apple está basado en una variante de UNIX llamada <strong>Darwin</strong>. Esto le confiere una robusta estabilidad, seguridad y capacidades de multitarea avanzadas.'
        },
        'uefiConcept': {
            title: '🖥️ UEFI',
            description: '<strong>UEFI</strong> (Unified Extensible Firmware Interface) reemplazó al BIOS, siendo un firmware moderno que ofrece mayor seguridad y arranques más rápidos en Macs.'
        },
        'firmwareConcept': {
            title: '⚙️ Firmware',
            description: 'El <strong>Firmware</strong> es el primer "código" que se ejecuta al encender la máquina, inicializando el hardware antes de que macOS cargue.'
        }
    };

    // Create a single concept display area for each side
    const classicConceptWindowsContainer = document.getElementById('classicConceptWindowsContainer');
    const modernConceptWindowsContainer = document.getElementById('modernConceptWindowsContainer');

    function createConceptDisplay(containerId, isModern) {
        const container = document.getElementById(containerId);
        const displayDiv = document.createElement('div');
        displayDiv.id = `${containerId}Display`;
        displayDiv.className = `concept-display ${isModern ? 'modern-back' : 'classic-back'}`;
        displayDiv.innerHTML = `
            <h4 id="${containerId}DisplayTitle"></h4>
            <p id="${containerId}DisplayContent"></p>
        `;
        container.appendChild(displayDiv);
        return displayDiv;
    }

    const classicDisplay = createConceptDisplay('classicConceptWindowsContainer', false);
    const modernDisplay = createConceptDisplay('modernConceptWindowsContainer', true);

    // Function to show/hide concept display
    function showConcept(displayElement, title, content) {
        const titleElement = displayElement.querySelector('h4');
        const contentElement = displayElement.querySelector('p');
        
        titleElement.innerHTML = title;
        contentElement.innerHTML = content;
        
        displayElement.classList.add('show');
    }

    function hideConcept(displayElement) {
        displayElement.classList.remove('show');
    }

    // Function to handle clicking on concept icons
    function setupConceptIcon(iconId, conceptData, displayElement) {
        document.getElementById(iconId).addEventListener('click', () => {
            // Check if this specific concept is already being displayed
            const isCurrentlyDisplayed = displayElement.classList.contains('show') && 
                                         displayElement.querySelector('h4').innerHTML === conceptData.title;

            // Hide all concept displays first, then show the clicked one (or hide if already showing)
            hideConcept(classicDisplay);
            hideConcept(modernDisplay);

            if (!isCurrentlyDisplayed) {
                showConcept(displayElement, conceptData.title, conceptData.description);
            }
        });
    }

    // Setup Classic concept icons
    setupConceptIcon('classicBootromConceptIcon', classicConcepts.bootromConcept, classicDisplay);
    setupConceptIcon('classicPostConceptIcon', classicConcepts.postConcept, classicDisplay);
    setupConceptIcon('classicFirmwareConceptIcon', classicConcepts.firmwareConcept, classicDisplay);

    // Setup Modern concept icons
    setupConceptIcon('modernUnixConceptIcon', modernConcepts.unixConcept, modernDisplay);
    setupConceptIcon('modernUefiConceptIcon', modernConcepts.uefiConcept, modernDisplay);
    setupConceptIcon('modernFirmwareConceptIcon', modernConcepts.firmwareConcept, modernDisplay);

    // Helper to hide all modern app windows
    function hideAllAppWindows() {
        document.querySelectorAll('.modern-window.app-window').forEach(w => w.style.display = 'none');
    }

    // Function to open specific app window (and hide others)
    function openAppWindow(windowId) {
        hideAllAppWindows();
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            windowElement.style.display = 'block';
            // Bring to front
            windowElement.style.zIndex = '1002'; // A higher z-index for the active window
        }
    }

    // Function to open specific classic window (timeline is the only dynamic one here)
    function openClassicWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            windowElement.style.display = 'block';
            windowElement.style.zIndex = '1001'; // Ensure classic windows are also on top when opened
        }
    }

    // Function to open specific modern window (boot and creative suite)
    function openModernWindow(windowId) {
        const windowElement = document.getElementById(windowId);
        if (windowElement) {
            windowElement.style.display = 'block';
            windowElement.style.zIndex = '1001'; // Ensure modern non-dock windows are also on top when opened
        }
    }

    // Setup dock and desktop icons functionality
    setupDesktopIcons(openAppWindow, openClassicWindow, openModernWindow);

    // Now that all dynamic windows are created, setup draggable elements
    setupDraggableElements();

    // Animation for initial load
    window.addEventListener('load', () => {
        document.querySelectorAll('.os-container').forEach((container, index) => {
            container.style.opacity = '0';
            container.style.transform = 'translateY(50px)';
            setTimeout(() => {
                container.style.transition = 'all 0.8s ease';
                container.style.opacity = '1';
                container.style.transform = 'translateY(0)';
            }, index * 300);
        });
    });
});