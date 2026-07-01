document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. SISTEMA DE PARTÍCULAS
    // ==========================================================================
    const particlesContainer = document.getElementById('particles-container');
    if (particlesContainer) {
        // Reducimos partículas en mobile para optimizar performance
        const isMobile = window.innerWidth < 768;
        const particleCount = isMobile ? 20 : 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posiciones iniciales aleatorias
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            
            // Retardo y duración aleatoria de animación
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (12 + Math.random() * 10) + 's';
            
            // Opacidad y tamaño aleatorio
            const scale = 0.5 + Math.random() * 1.5;
            particle.style.transform = `scale(${scale})`;
            particle.style.opacity = (0.1 + Math.random() * 0.4).toString();
            
            particlesContainer.appendChild(particle);
        }
    }

    // ==========================================================================
    // 2. NAVBAR STICKY & ACTIVE LINKS
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ejecutar al inicio por si se recarga la página con scroll

    // ==========================================================================
    // 3. MENÚ MÓVIL (HAMBURGUESA)
    // ==========================================================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animación del botón hamburguesa
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Cerrar menú al hacer clic en un enlace
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // ==========================================================================
    // 4. ANIMACIÓN AL HACER SCROLL (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.reveal-element');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Dejamos de observar una vez animado
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ==========================================================================
    // 5. CONTADORES ANIMADOS DE ESTADÍSTICAS
    // ==========================================================================
    const statsSection = document.querySelector('.metrics');
    const statNumbers = document.querySelectorAll('.metric-number');
    let animatedStats = false;

    const animateCounter = (element, target, duration = 2000) => {
        const hasPlus = element.textContent.includes('+');
        const hasPercentage = element.textContent.includes('%');
        let current = 0;
        const stepTime = 16; // Aprox 60fps
        const totalSteps = duration / stepTime;
        const increment = target / totalSteps;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                let text = Math.round(target).toString();
                if (hasPercentage) text += '%';
                if (hasPlus) text = '+' + text;
                element.textContent = text;
                clearInterval(timer);
            } else {
                let text = Math.round(current).toString();
                if (hasPercentage) text += '%';
                if (hasPlus) text = '+' + text;
                element.textContent = text;
            }
        }, stepTime);
    };

    const startStatsAnimation = () => {
        statNumbers.forEach(stat => {
            const rawText = stat.textContent;
            // Extraer solo los números
            const target = parseFloat(rawText.replace(/[^0-9.]/g, ''));
            if (!isNaN(target)) {
                stat.textContent = rawText.includes('+') ? '+0' : '0';
                if (rawText.includes('%')) stat.textContent += '%';
                animateCounter(stat, target, 2000);
            }
        });
    };

    if (statsSection && statNumbers.length > 0) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animatedStats) {
                    animatedStats = true;
                    startStatsAnimation();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        statsObserver.observe(statsSection);
    }

    // ==========================================================================
    // 6. DASHBOARD INTERACTIVO - CANVAS SIMULADO DE ESCANEO
    // ==========================================================================
    const canvas = document.getElementById('chartCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = canvas.offsetWidth;
        let height = canvas.height = canvas.offsetHeight;

        // Escuchar cambios de tamaño de pantalla
        window.addEventListener('resize', () => {
            if (canvas.offsetWidth > 0) {
                width = canvas.width = canvas.offsetWidth;
                height = canvas.height = canvas.offsetHeight;
            }
        });

        let points = [];
        const maxPoints = 30;
        for (let i = 0; i < maxPoints; i++) {
            points.push(height / 2 + (Math.random() - 0.5) * 40);
        }

        let scanLineX = 0;
        let animationFrameId;

        const drawScanChart = () => {
            ctx.clearRect(0, 0, width, height);

            // Dibujar rejilla (Grid) de fondo
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
            ctx.lineWidth = 1;
            const gridSpacing = 20;
            for (let x = 0; x < width; x += gridSpacing) {
                ctx.beginPath();
                ctx.moveTo(x, 0);
                ctx.lineTo(x, height);
                ctx.stroke();
            }
            for (let y = 0; y < height; y += gridSpacing) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(width, y);
                ctx.stroke();
            }

            // Dibujar gradiente de relleno bajo la curva
            const gradientFill = ctx.createLinearGradient(0, 0, 0, height);
            gradientFill.addColorStop(0, 'rgba(34, 197, 94, 0.15)');
            gradientFill.addColorStop(1, 'rgba(34, 197, 94, 0)');

            ctx.beginPath();
            ctx.moveTo(0, height);
            
            // Trazar curva de diagnóstico
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#22c55e';
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#22c55e';

            const step = width / (maxPoints - 1);
            
            ctx.lineTo(0, points[0]);
            for (let i = 1; i < maxPoints; i++) {
                const x = i * step;
                const y = points[i];
                // Suavizar curva mediante Bézier cuadrática
                const prevX = (i - 1) * step;
                const prevY = points[i - 1];
                const cpX = (prevX + x) / 2;
                ctx.quadraticCurveTo(prevX, prevY, cpX, (prevY + y) / 2);
            }
            ctx.lineTo(width, points[maxPoints - 1]);
            ctx.stroke();

            // Rellenar área inferior
            ctx.shadowBlur = 0; // Desactivar sombra para el relleno
            ctx.lineTo(width, height);
            ctx.fillStyle = gradientFill;
            ctx.fill();

            // Dibujar barra vertical de escaneo
            scanLineX += 2.5;
            if (scanLineX > width) {
                scanLineX = 0;
                // Modificar levemente los datos en cada ciclo de escaneo
                points.shift();
                points.push(height / 2 + (Math.random() - 0.5) * 60);
            }

            ctx.strokeStyle = 'rgba(34, 197, 94, 0.6)';
            ctx.lineWidth = 2;
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#22c55e';
            ctx.beginPath();
            ctx.moveTo(scanLineX, 0);
            ctx.lineTo(scanLineX, height);
            ctx.stroke();
            ctx.shadowBlur = 0;

            // Dibujar un punto que siga la línea de escaneo en la curva
            const pointIndex = Math.min(Math.floor(scanLineX / step), maxPoints - 1);
            const currentY = points[pointIndex];
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(scanLineX, currentY, 5, 0, Math.PI * 2);
            ctx.fill();
            
            // Círculo exterior brillante
            ctx.strokeStyle = '#22c55e';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(scanLineX, currentY, 10, 0, Math.PI * 2);
            ctx.stroke();

            // Agregar pequeña fluctuación de datos simulando un latido/procesamiento
            if (Math.random() > 0.92) {
                const indexToChange = Math.floor(Math.random() * maxPoints);
                points[indexToChange] = height / 2 + (Math.random() - 0.5) * 50;
            }

            animationFrameId = requestAnimationFrame(drawScanChart);
        };

        // Animación progresiva en la carga de la página
        const progressFill = document.querySelector('.progress-bar-fill');
        const scanPercent = document.getElementById('scanPercent');
        
        const activateDashboard = () => {
            drawScanChart();
            if (progressFill && scanPercent) {
                progressFill.style.width = '96%';
                let currentPct = 0;
                const pctInterval = setInterval(() => {
                    currentPct += 1;
                    scanPercent.textContent = currentPct + '%';
                    if (currentPct >= 96) {
                        clearInterval(pctInterval);
                    }
                }, 20);
            }
        };

        // Activar diagnóstico al entrar en pantalla
        const dashboardSection = document.querySelector('.showcase');
        const dashboardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    activateDashboard();
                    dashboardObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        dashboardObserver.observe(dashboardSection);
    }

    // ==========================================================================
    // 7. COMPATIBILIDAD CON DISPOSITIVOS TÁCTILES PARA FLIP CARDS
    // ==========================================================================
    const flipCards = document.querySelectorAll('.service-card-flip');
    flipCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Si el usuario hace click en móviles, forzamos el flip
            if (window.innerWidth < 1024) {
                // Previene que se haga flip si se hace click en algún enlace interno (si existiera)
                if (e.target.tagName !== 'A' && e.target.tagName !== 'BUTTON') {
                    card.classList.toggle('flipped');
                    
                    // Deshacer el flip en las otras tarjetas para mantener el orden
                    flipCards.forEach(otherCard => {
                        if (otherCard !== card) {
                            otherCard.classList.remove('flipped');
                        }
                    });
                }
            }
        });
    });

    // ==========================================================================
    // 8. FORMULARIO DE CONTACTO (CALLBACK)
    // ==========================================================================
    const callbackForm = document.getElementById('callbackForm');
    const formFeedback = document.getElementById('formFeedback');

    if (callbackForm && formFeedback) {
        callbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = callbackForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Obtener datos ingresados
            const name = document.getElementById('formName').value;
            const phone = document.getElementById('formPhone').value;
            const service = document.getElementById('formService').value;

            // Deshabilitar botón y mostrar estado de carga premium
            submitBtn.disabled = true;
            submitBtn.textContent = 'Procesando Solicitud...';
            submitBtn.style.filter = 'brightness(0.8)';
            
            formFeedback.className = 'form-feedback';
            formFeedback.textContent = '';

            // Crear el objeto de datos en formato JSON
            const payload = {
                nombre: name,
                telefono: phone,
                servicio: service,
                fecha_solicitud: new Date().toISOString()
            };

            // Envío real de datos al webhook (n8n) en formato JSON
            fetch('https://jpatzan.app.n8n.cloud/webhook/fb16eac0-0c2a-4de4-abf5-195cefa9ff8c', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            })
            .then(response => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                submitBtn.style.filter = 'none';

                if (response.ok) {
                    // Mostrar respuesta exitosa con animación
                    formFeedback.classList.add('success');
                    formFeedback.innerHTML = `✓ ¡Excelente, ${name}! Tu solicitud para <strong>${service}</strong> ha sido enviada. Te llamaremos al <strong>${phone}</strong> en menos de 10 minutos.`;
                    
                    // Reiniciar el formulario
                    callbackForm.reset();
                } else {
                    throw new Error('Error en la respuesta del servidor');
                }
            })
            .catch(error => {
                // Habilitar botón de nuevo en caso de fallo real de red
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
                submitBtn.style.filter = 'none';

                // Mostrar respuesta de error
                formFeedback.classList.add('error');
                formFeedback.textContent = '❌ Hubo un problema al enviar tus datos. Por favor, inténtalo de nuevo o llámanos directamente.';
                console.error('Error al enviar webhook:', error);
            })
            .finally(() => {
                // Quitar feedback después de 7 segundos
                setTimeout(() => {
                    formFeedback.style.opacity = '0';
                    formFeedback.style.transition = 'opacity 1s ease';
                    setTimeout(() => {
                        formFeedback.innerHTML = '';
                        formFeedback.style.opacity = '1';
                        formFeedback.className = 'form-feedback';
                    }, 1000);
                }, 7000);
            });
        });
    }
});
