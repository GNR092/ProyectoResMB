/**
 * Lógica para el componente de Reporte de Presupuesto (Alpine.js)
 */
function registrarComponenteReportePresupuesto() {
    Alpine.data('reportePresupuestoComponent', function () {
        return {
            pantalla: 'menu', // 'menu', 'presupuesto', 'cuentas', 'completo', 'proveedores', 'compras', 'movimientos', 'solo_presupuesto', 'solo_ejecutado'
            idRazonSocial: '',
            idPlace: [], // Ahora es un array para selecciones múltiples
            verGlobal: false,
            anio: '',
            mesInicio: '',
            mesFin: '',
            meses: [],

            razonesSociales: [],
            todosPlaces: [],
            departamentos: [], // Representa Unidades Operativas ahora en el reporte
            departamentosBancos: [],
            departamentosCompleto: [],
            departamentosOriginales: [],
            gruposUnicos: [],
            unidadesSeleccionadas: [],
            gruposSeleccionados: [],
            choicesUnidad: null,
            choicesGrupo: null,
            totalesGeneralesCalculados: { asignado: 0, importesPorMes: {} },

            // Nuevos arrays para las sub-pantallas
            listaProveedores: [],
            listaProveedoresFiltrada: [], // Para búsqueda local
            proveedorSeleccionado: null, // Para el modal de detalles
            
            // Paginación proveedores
            currentPageProveedor: 1,
            rowsPerPageProveedor: 10,
            filtroNombreProveedor: '',
            filtroServicioProveedor: '',

            reporteCompras: [],
            movimientosProveedor: [],
            movimientoSeleccionado: null,

            vencimientos: [],
            vencimientosRaw: [], // Solicitudes individuales procesadas
            vencimientosAgrupados: [], // Proveedores agrupados
            reporteDetallado: false, 
            currentPageVencimientos: 1,
            rowsPerPageVencimientos: 15,
            filtroTextoVencimientos: '',
            
            // Nuevos filtros Choices.js para Vencimientos
            filtrosFolioVenc: '',
            filtrosProveedoresVenc: [],
            filtrosRazonesVenc: [],
            filtrosPlacesVenc: [],
            filtrosDeptosVenc: [],
            filtroEstatusVenc: '',
            
            choicesProvVenc: null,
            choicesRazonVenc: null,
            choicesPlaceVenc: null,
            choicesDeptoVenc: null,

            // Solicitudes sin cotizar
            solicitudesSinCotizar: [],
            totalesSinCoti: { cantidad: 0, costo_total: 0 },
            filtroTextoFolioSinCoti: '',
            filtroFechaDesdeSinCoti: '',
            filtroFechaHastaSinCoti: '',
            filtrosEstadoSinCoti: ['Aprobacion Pendiente', 'En espera'],
            filtrosRazonSinCoti: [],
            filtrosComplejoSinCoti: [],
            filtrosDeptoSinCoti: [],
            filtrosTipoSinCoti: [],
            currentPageSinCoti: 1,
            rowsPerPageSinCoti: 15,
            choicesEstadoSinCoti: null,
            choicesRazonSinCoti: null,
            choicesComplejoSinCoti: null,
            choicesDeptoSinCoti: null,
            choicesTipoSinCoti: null,
            // ============ SOLICITUDES REALIZADAS (server-side) ============
            realizadas: {
                datos: [],
                totales: { cantidad: 0, costo_total: 0 },
                paginacion: { pagina: 1, por_pagina: 15, total_registros: 0, total_paginas: 0 },
                filtros: { folio: '', fecha_inicio: '', fecha_fin: '', estado: [], razon: [], complejo: [], depto: [], tipo: [] },
                opciones: { razon: [], complejo: [], depto: [] },
                choices: { estado: null, razon: null, complejo: null, depto: null, tipo: null },
                cargando: false,
                error: false,
                mensaje: ''
            },

            // Solicitudes mandadas a cotizar
            // OJO: el filtro de estado arranca VACIO a proposito (a diferencia del hermano,
            // que usa ['Aprobacion Pendiente','En espera']). Este reporte debe incluir
            // tambien las solicitudes que ya salieron de la etapa de cotizacion.
            solicitudesMandaCoti: [],
            totalesMandaCoti: { cantidad: 0, costo_total: 0, con_evento: 0, sin_evento: 0 },
            cargandoMandaCoti: false,
            filtroTextoFolioMandaCoti: '',
            filtroFechaDesdeMandaCoti: '',
            filtroFechaHastaMandaCoti: '',
            filtrosEstadoMandaCoti: [],
            filtrosRazonMandaCoti: [],
            filtrosComplejoMandaCoti: [],
            filtrosDeptoMandaCoti: [],
            filtrosTipoMandaCoti: [],
            filtrosOrigenMandaCoti: [],
            currentPageMandaCoti: 1,
            rowsPerPageMandaCoti: 15,
            choicesRazonMandaCoti: null,
            choicesComplejoMandaCoti: null,
            choicesDeptoMandaCoti: null,
            choicesTipoMandaCoti: null,
            choicesEstadoMandaCoti: null,
            choicesOrigenMandaCoti: null,

            // Reporte Pagos Pendientes
            pagosPendientes: [],
            totalesPagosPend: { cantidad: 0, total_general: 0, saldo_total: 0 },
            filtroTextoFolioPagosPend: '',
            filtrosRazonPagosPend: [],
            filtrosComplejoPagosPend: [],
            filtrosDeptosPagosPend: [],
            filtrosUsuarioPagosPend: [],
            filtrosFormaPagoPagosPend: [],
            filtrosTipoPagosPend: [],
            filtrosEstadoPagosPend: [],
            agruparPorDepartamento: false,
            currentPagePagosPend: 1,
            rowsPerPagePagosPend: 15,
            choicesRazonPagosPend: null,
            choicesComplejoPagosPend: null,
            choicesDeptosPagosPend: null,
            choicesUsuarioPagosPend: null,
            choicesFormaPagoPagosPend: null,
            choicesTipoPagosPend: null,
            choicesEstadoPagosPend: null,
            modalFechaCorteAbierto: false,
            fechaCorteExport: '',
            tipoExportacionPagosPend: 'excel',
            modalFechaCorteGlobalAbierto: false,
            fechaCorteGlobal: '',
            tipoExportacionGlobal: 'excel',

            // Reporte Requisiciones Pagadas
            pagosRealizados: [],
            totalesPagosRealizados: { cantidad: 0, total_general: 0 },
            filtroTextoFolioPagosRealizados: '',
            filtrosRazonPagosRealizados: [],
            filtrosComplejoPagosRealizados: [],
            filtrosDeptosPagosRealizados: [],
            filtrosUsuarioPagosRealizados: [],
            filtrosFormaPagoPagosRealizados: [],
            filtrosTipoPagosRealizados: [],
            filtroFechaInicioPagosRealizados: '',
            filtroFechaFinPagosRealizados: '',
            currentPagePagosRealizados: 1,
            rowsPerPagePagosRealizados: 15,
            choicesRazonPagosRealizados: null,
            choicesComplejoPagosRealizados: null,
            choicesDeptosPagosRealizados: null,
            choicesUsuarioPagosRealizados: null,
            choicesFormaPagoPagosRealizados: null,
            choicesTipoPagosRealizados: null,
            tipoExportacionPagosRealizados: 'excel',

            // Paginación y filtrado movimientos
            currentPageMovimientos: 1,
            rowsPerPageMovimientos: 15,
            filtroTextoMovimientos: '',
            fechaInicioMovimientos: '',
            fechaFinMovimientos: '',

            dptosSeleccionados: [],
            choicesDpto: null,
            choicesMeses: null,
            choicesPlaces: null, // Instancia para el selector de complejos
            years: [],
            totalesGenerales: {
                asignado: 0,
                comprometido: 0,
                ejecutado: 0,
                disponible: 0,
                porcentaje: 0
            },

            cargando: false,
            mensaje: '',
            error: false,
            hayExcedidos: false,

            init() {
                if (this.$el) {
                    this.razonesSociales = JSON.parse(this.$el.dataset.razonesJson || '[]');
                    this.todosPlaces     = JSON.parse(this.$el.dataset.placesJson || '[]');
                    // Catalogo completo de departamentos (para Solicitudes Realizadas).
                    this.catalogoDepartamentos = JSON.parse(this.$el.dataset.departamentosJson || '[]');
                    this.realizadas.opciones.razon    = [...new Set(this.razonesSociales.map(r => (r.Nombre ?? r)).filter(Boolean))];
                    this.realizadas.opciones.complejo = [...new Set(this.todosPlaces.map(p => (p.Nombre_Corto ?? p)).filter(Boolean))];
                    this.realizadas.opciones.depto    = [...this.catalogoDepartamentos].filter(Boolean);
                }

                const now = new Date();
                const currentYear = now.getFullYear();
                
                // 1. Generar lista de años primero
                this.years = [];
                for (let i = currentYear; i >= currentYear - 5; i--) {
                    this.years.push(String(i));
                }

                // 2. Establecer valores por defecto al final para asegurar el vínculo reactivo
                this.anio = String(currentYear);
                const currentMonth = now.getMonth() + 1;
                this.mesInicio = String(currentMonth);
                this.mesFin = String(currentMonth);
                this.actualizarMesesDesdeIntervalo(false);
                this.idPlace = [];
                
                // Rango por defecto para movimientos: Año completo actual
                this.fechaInicioMovimientos = `${currentYear}-01-01`;
                this.fechaFinMovimientos = `${currentYear}-12-31`;
            },

            actualizarMesesDesdeIntervalo(cargar = true) {
                let inicio = parseInt(this.mesInicio);
                let fin = parseInt(this.mesFin);
                if (isNaN(inicio) || isNaN(fin)) return;

                // Validar lógica: si inicio > fin, ajustamos el fin para que sea igual al inicio
                if (inicio > fin) {
                    this.mesFin = String(inicio);
                    fin = inicio;
                }
                
                this.meses = [];
                for (let i = inicio; i <= fin; i++) {
                    this.meses.push(String(i));
                }

                if (!cargar) return;

                // Disparar carga de datos según la pantalla
                if (this.pantalla === 'presupuesto' || this.pantalla === 'solo_presupuesto' || this.pantalla === 'solo_ejecutado') this.cargarComparativo();
                if (this.pantalla === 'cuentas') this.cargarComparativoBancos();
                if (this.pantalla === 'completo') this.cargarReporteCompleto();
                if (this.pantalla === 'compras') this.cargarReporteCompras();
                if (this.pantalla === 'movimientos') this.cargarMovimientosProveedor();
            },

            initChoicesMeses(refName) {
                // Función depreciada, ahora usamos selectores de intervalo mesInicio/mesFin
            },

            initChoicesPlaces(refName) {
                if (typeof Choices === 'undefined') return;
                
                if (this.choicesPlaces) {
                    this.choicesPlaces.destroy();
                    this.choicesPlaces = null;
                }

                if (!refName) return;

                const selectEl = this.$refs[refName];
                if (!selectEl) return;

                this.choicesPlaces = new Choices(selectEl, {
                    removeItemButton: true,
                    itemSelectText: '',
                    placeholderValue: 'Seleccione Complejo(s)',
                    searchPlaceholderValue: 'Buscar complejo...',
                    shouldSort: false,
                    allowHTML: true
                });

                // Establecer valor inicial si hay algo en idPlace
                if (this.idPlace && this.idPlace.length > 0) {
                    this.choicesPlaces.setChoiceByValue(this.idPlace.map(String));
                }

                selectEl.addEventListener('change', () => {
                    this.idPlace = this.choicesPlaces.getValue(true).map(String);
                    this.actualizarMesesDesdeIntervalo();
                });
            },

            irAPantalla(nueva) {
                this.pantalla = nueva;
                this.departamentos = [];
                this.departamentosBancos = [];
                this.departamentosCompleto = [];
                this.departamentosOriginales = [];
                this.gruposUnicos = [];
                this.unidadesSeleccionadas = [];
                this.gruposSeleccionados = [];

                this.listaProveedores = [];
                this.listaProveedoresFiltrada = [];
                this.proveedorSeleccionado = null;
                this.reporteCompras = [];
                this.movimientosProveedor = [];

                this.solicitudesSinCotizar = [];
                this.totalesSinCoti = { cantidad: 0, costo_total: 0 };
                this.filtroTextoFolioSinCoti = '';
                this.filtroFechaDesdeSinCoti = '';
                this.filtroFechaHastaSinCoti = '';
                this.filtrosEstadoSinCoti = ['Aprobacion Pendiente', 'En espera'];
                this.filtrosRazonSinCoti = [];
                this.filtrosComplejoSinCoti = [];
                this.filtrosDeptoSinCoti = [];
                this.filtrosTipoSinCoti = [];
                this.currentPageSinCoti = 1;

                this.solicitudesMandaCoti = [];
                this.totalesMandaCoti = { cantidad: 0, costo_total: 0, con_evento: 0, sin_evento: 0 };
                this.cargandoMandaCoti = false;
                this.filtroTextoFolioMandaCoti = '';
                this.filtroFechaDesdeMandaCoti = '';
                this.filtroFechaHastaMandaCoti = '';
                this.filtrosEstadoMandaCoti = [];
                this.filtrosRazonMandaCoti = [];
                this.filtrosComplejoMandaCoti = [];
                this.filtrosDeptoMandaCoti = [];
                this.filtrosTipoMandaCoti = [];
                this.filtrosOrigenMandaCoti = [];
                this.currentPageMandaCoti = 1;
                ['choicesRazonMandaCoti', 'choicesComplejoMandaCoti', 'choicesDeptoMandaCoti',
                    'choicesTipoMandaCoti', 'choicesEstadoMandaCoti', 'choicesOrigenMandaCoti'].forEach(c => {
                    if (this[c]) { try { this[c].destroy(); } catch (e) { /* noop */ } this[c] = null; }
                });

                this.pagosPendientes = [];
                this.totalesPagosPend = { cantidad: 0, total_general: 0, saldo_total: 0 };
                this.filtroTextoFolioPagosPend = '';
                this.filtrosRazonPagosPend = [];
                this.filtrosComplejoPagosPend = [];
                this.filtrosDeptosPagosPend = [];
                this.filtrosUsuarioPagosPend = [];
                this.filtrosFormaPagoPagosPend = [];
                this.filtrosTipoPagosPend = [];
                this.filtrosEstadoPagosPend = [];
                this.agruparPorDepartamento = false;
                this.currentPagePagosPend = 1;
                this.modalFechaCorteAbierto = false;
                this.modalFechaCorteGlobalAbierto = false;
                ['choicesRazonPagosPend', 'choicesComplejoPagosPend', 'choicesDeptosPagosPend', 'choicesUsuarioPagosPend', 'choicesFormaPagoPagosPend', 'choicesTipoPagosPend', 'choicesEstadoPagosPend'].forEach(c => {
                    if (this[c]) { try { this[c].destroy(); } catch (e) { /* noop */ } this[c] = null; }
                });

                this.dptosSeleccionados = [];
                this.verGlobal = false;
                
                if (this.choicesPlaces) {
                    this.choicesPlaces.destroy();
                    this.choicesPlaces = null;
                }
                if (this.choicesUnidad) {
                    this.choicesUnidad.destroy();
                    this.choicesUnidad = null;
                }
                if (this.choicesGrupo) {
                    this.choicesGrupo.destroy();
                    this.choicesGrupo = null;
                }
                
                this.idPlace = [];
                this.idRazonSocial = '';

                if (nueva !== 'menu') {
                    this.$nextTick(() => {
                        const refMapPlaces = {
                            'presupuesto': 'placesSelectorPresupuesto',
                            'cuentas': 'placesSelectorCuentas',
                            'completo': 'placesSelectorCompleto',
                            'movimientos': 'placesSelectorMovimientos',
                            'solo_presupuesto': 'placesSelectorSoloPresupuesto',
                            'solo_ejecutado': 'placesSelectorSoloEjecutado'
                        };
                        
                        if (refMapPlaces[nueva]) this.initChoicesPlaces(refMapPlaces[nueva]);
                        this.actualizarMesesDesdeIntervalo();

                        // Carga automática si aplica
                        if (nueva === 'proveedores') this.cargarListaProveedores();
                        if (nueva === 'movimientos') this.cargarMovimientosProveedor();
                        if (nueva === 'vencimientos') {
                            this.cargarReporteVencimientos();
                            this.initChoicesVencimientos();
                        }
                        if (nueva === 'sincotizar') {
                            this.cargarSolicitudesSinCotizar();
                        }
                        if (nueva === 'realizadas') {
                            this.realizadas.paginacion.pagina = 1;
                            this.cargarSolicitudesRealizadas();
                        }
                        if (nueva === 'mandacotizar') {
                            this.cargarSolicitudesMandaCoti();
                        }
                        if (nueva === 'pagos_pendientes') {
                            this.cargarPagosPendientes();
                            this.initChoicesPagosPendientes();
                        }
                        if (nueva === 'pagos_realizados') {
                            this.cargarPagosRealizados();
                            this.initChoicesPagosRealizados();
                        }
                    });
                }
            },

            actualizarRazonSocial(pantalla) {
                this.idPlace = [];
                this.departamentos = [];
                this.departamentosBancos = [];
                this.departamentosCompleto = [];
                this.departamentosOriginales = [];
                this.gruposUnicos = [];
                this.unidadesSeleccionadas = [];
                this.gruposSeleccionados = [];
                
                if (this.choicesUnidad) { this.choicesUnidad.destroy(); this.choicesUnidad = null; }
                if (this.choicesGrupo) { this.choicesGrupo.destroy(); this.choicesGrupo = null; }

                const refMap = {
                    'presupuesto': 'placesSelectorPresupuesto',
                    'cuentas': 'placesSelectorCuentas',
                    'completo': 'placesSelectorCompleto',
                    'movimientos': 'placesSelectorMovimientos',
                    'solo_presupuesto': 'placesSelectorSoloPresupuesto',
                    'solo_ejecutado': 'placesSelectorSoloEjecutado'
                };
                
                this.$nextTick(() => {
                    if (refMap[pantalla]) this.initChoicesPlaces(refMap[pantalla]);
                    this.actualizarMesesDesdeIntervalo();
                });
            },

            // Funciones para la pantalla de proveedores
            async cargarListaProveedores() {
                this.cargando = true;
                this.listaProveedores = [];
                this.listaProveedoresFiltrada = [];
                this.currentPageProveedor = 1;
                this.filtroNombreProveedor = '';
                this.filtroServicioProveedor = '';

                try {
                    const res = await fetch(`${BASE_URL}api/providers/full-list`);
                    if (res.ok) {
                        this.listaProveedores = await res.json();
                        this.aplicarFiltrosProveedor();
                    }
                } catch (e) { console.error(e); }
                finally { this.cargando = false; }
            },

            aplicarFiltrosProveedor() {
                const nombre = this.filtroNombreProveedor.toLowerCase();
                const servicio = this.filtroServicioProveedor.toLowerCase();

                this.listaProveedoresFiltrada = this.listaProveedores.filter(p => 
                    p.RazonSocial.toLowerCase().includes(nombre) &&
                    (p.Servicio ? p.Servicio.toLowerCase().includes(servicio) : true)
                );
                this.currentPageProveedor = 1; // Reset a página 1 al filtrar
            },

            get totalPagesProveedor() {
                return Math.ceil(this.listaProveedoresFiltrada.length / this.rowsPerPageProveedor) || 1;
            },

            get paginatedProveedores() {
                const start = (this.currentPageProveedor - 1) * this.rowsPerPageProveedor;
                const end = start + this.rowsPerPageProveedor;
                return this.listaProveedoresFiltrada.slice(start, end);
            },

            get paginationDataProveedor() {
                if (typeof generatePaginationNumbers === 'undefined') return [];
                return generatePaginationNumbers(this.currentPageProveedor, this.totalPagesProveedor, 7);
            },

            cambiarPaginaProveedor(page) {
                if (page < 1 || page > this.totalPagesProveedor) return;
                this.currentPageProveedor = page;
            },

            verDetalleProveedor(p) {
                this.proveedorSeleccionado = p;
            },

            exportarProveedoresExcel() {
                window.location.href = `${BASE_URL}api/providers/exportar-excel`;
            },

            exportarProveedoresPdf() {
                window.location.href = `${BASE_URL}api/providers/exportar-pdf`;
            },

            async cargarReporteCompras() {
                if (!this.verGlobal && (!this.idPlace || this.idPlace.length === 0)) return;
                this.cargando = true;
                console.log("Cargando reporte de pagado/por pagar...");
                setTimeout(() => { this.cargando = false; }, 500);
            },

            async cargarMovimientosProveedor() {
                // Ya no hay restricciones de verGlobal o complejos: cargamos todo para filtrar localmente
                this.cargando = true;
                this.movimientosProveedor = [];
                this.mensaje = '';
                this.currentPageMovimientos = 1;

                try {
                    const res = await fetch(`${BASE_URL}api/historic/movimientos-proveedor`);
                    if (res.ok) {
                        const data = await res.json();
                        this.movimientosProveedor = Array.isArray(data) ? data : [];
                    } else {
                        this.mensaje = 'Error al cargar los movimientos del servidor.';
                        this.error = true;
                    }
                } catch (e) {
                    console.error("Error cargando movimientos:", e);
                    this.mensaje = 'Error de conexión.';
                    this.error = true;
                } finally {
                    this.cargando = false;
                }
            },

            async cargarReporteVencimientos() {
                this.cargando = true;
                this.vencimientosRaw = [];
                this.vencimientosAgrupados = [];
                this.currentPageVencimientos = 1;

                try {
                    const res = await fetch(`${BASE_URL}api/historic/reporte-vencimientos`);
                    if (res.ok) {
                        const rawData = await res.json();
                        const hoy = new Date();
                        hoy.setHours(0, 0, 0, 0);

                        // 1. PROCESAMIENTO INDIVIDUAL (DETALLADO)
                        this.vencimientosRaw = (Array.isArray(rawData) ? rawData : []).map(item => {
                            const baseDateStr = item.FechaRefPago || item.FechaOrden;
                            let diasVencidos = 0;
                            let claseSemaforo = 'bg-white';
                            let textoVencimiento = 'Al corriente';

                            if (baseDateStr) {
                                const baseDate = new Date(baseDateStr.replace(/-/g, '/').split(' ')[0]);
                                const fechaVencimiento = new Date(baseDate);
                                fechaVencimiento.setDate(fechaVencimiento.getDate() + (parseInt(item.Dias_Credito) || 0));

                                // Formatear fecha de vencimiento (DD/MM/YYYY)
                                const fVencDay = String(fechaVencimiento.getDate()).padStart(2, '0');
                                const fVencMonth = String(fechaVencimiento.getMonth() + 1).padStart(2, '0');
                                const fVencYear = fechaVencimiento.getFullYear();
                                item.fechaVencimientoStr = `${fVencDay}/${fVencMonth}/${fVencYear}`;

                                const diffTime = hoy.getTime() - fechaVencimiento.getTime();
                                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                                if (diffDays > 0) {
                                    diasVencidos = diffDays;
                                    textoVencimiento = `${diasVencidos} d vencidos`;
                                    item.estatusVencimiento = 'Vencido';
                                    if (diasVencidos > 15) claseSemaforo = 'bg-gray-900 text-white';
                                    else if (diasVencidos > 5) claseSemaforo = 'bg-red-100 text-red-800';
                                    else claseSemaforo = 'bg-yellow-100 text-yellow-800';
                                } else if (diffDays === 0) {
                                    textoVencimiento = 'Hoy';
                                    item.estatusVencimiento = 'Pago Hoy';
                                    claseSemaforo = 'bg-blue-50 text-blue-800 font-bold';
                                } else {
                                    textoVencimiento = `${Math.abs(diffDays)} d`;
                                    item.estatusVencimiento = 'Por Vencer';
                                }
                            }

                            const montoCredito = parseFloat(item.Monto_Credito) || 0;
                            const porPagar = parseFloat(item.Total) || 0;
                            const saldoCalculado = montoCredito - porPagar;

                            return {
                                ...item,
                                importePorPagar: porPagar,
                                saldoCredito: Math.max(0, saldoCalculado),
                                importeExcedido: saldoCalculado < 0 ? Math.abs(saldoCalculado) : 0,
                                diasVencidos: diasVencidos,
                                textoVencimiento: textoVencimiento,
                                claseSemaforo: claseSemaforo,
                                fechaReferenciaStr: baseDateStr ? new Date(baseDateStr.replace(/-/g, '/')).toLocaleDateString('es-MX') : 'N/A'
                            };
                        });

                        // 2. PROCESAMIENTO AGRUPADO (POR PROVEEDOR)
                        const agrupado = rawData.reduce((acc, item) => {
                            const idProv = item.ID_Proveedor;
                            if (!acc[idProv]) {
                                acc[idProv] = {
                                    ID_Proveedor: item.ID_Proveedor,
                                    RFC: item.RFC,
                                    RazonSocial: item.RazonSocial,
                                    Monto_Credito: parseFloat(item.Monto_Credito) || 0,
                                    Dias_Credito: parseInt(item.Dias_Credito) || 0,
                                    importePorPagar: 0,
                                    fechaReferenciaBase: null,
                                    diasVencidos: 0,
                                    solicitudes: []
                                };
                            }

                            acc[idProv].importePorPagar += (parseFloat(item.Total) || 0);
                            acc[idProv].solicitudes.push({
                                No_Folio: item.No_Folio,
                                ID_Proveedor: item.ID_Proveedor,
                                ID_RazonSocial: item.ID_RazonSocial,
                                ID_Place: item.ID_Place,
                                ID_Dpto: item.ID_Dpto
                            });

                            const baseDateStr = item.FechaRefPago || item.FechaOrden;
                            if (baseDateStr) {
                                const baseDate = new Date(baseDateStr.replace(/-/g, '/').split(' ')[0]);
                                if (!acc[idProv].fechaReferenciaBase || baseDate < acc[idProv].fechaReferenciaBase) {
                                    acc[idProv].fechaReferenciaBase = baseDate;
                                }
                            }
                            return acc;
                        }, {});

                        this.vencimientosAgrupados = Object.values(agrupado).map(prov => {
                            let diasVencidos = 0;
                            let claseSemaforo = 'bg-white';
                            let textoVencimiento = 'Al corriente';

                            if (prov.fechaReferenciaBase) {
                                const fechaVencimiento = new Date(prov.fechaReferenciaBase);
                                fechaVencimiento.setDate(fechaVencimiento.getDate() + prov.Dias_Credito);
                                const diffDays = Math.ceil((hoy.getTime() - fechaVencimiento.getTime()) / (1000 * 60 * 60 * 24));

                                if (diffDays > 0) {
                                    diasVencidos = diffDays;
                                    textoVencimiento = `${diasVencidos} d`;
                                    prov.estatusVencimiento = 'Vencido';
                                    if (diasVencidos > 15) claseSemaforo = 'bg-gray-900 text-white';
                                    else if (diasVencidos > 5) claseSemaforo = 'bg-red-100 text-red-800';
                                    else claseSemaforo = 'bg-yellow-100 text-yellow-800';
                                } else if (diffDays === 0) {
                                    textoVencimiento = 'Hoy';
                                    prov.estatusVencimiento = 'Pago Hoy';
                                    claseSemaforo = 'bg-blue-50 text-blue-800 font-bold';
                                } else {
                                    textoVencimiento = `${Math.abs(diffDays)} d`;
                                    prov.estatusVencimiento = 'Por Vencer';
                                }
                            }

                            const saldoCalculado = prov.Monto_Credito - prov.importePorPagar;

                            return {
                                ...prov,
                                saldoCredito: Math.max(0, saldoCalculado),
                                importeExcedido: saldoCalculado < 0 ? Math.abs(saldoCalculado) : 0,
                                diasVencidos: diasVencidos,
                                textoVencimiento: textoVencimiento,
                                claseSemaforo: claseSemaforo,
                                fechaReferenciaStr: prov.fechaReferenciaBase ? prov.fechaReferenciaBase.toLocaleDateString('es-MX') : 'N/A'
                            };
                        });

                        // Ordenar ambas por vencimiento (descendente)
                        this.vencimientosRaw.sort((a, b) => b.diasVencidos - a.diasVencidos);
                        this.vencimientosAgrupados.sort((a, b) => b.diasVencidos - a.diasVencidos);
                    }
                } catch (e) {
                    console.error("Error cargando vencimientos:", e);
                } finally {
                    this.cargando = false;
                }
            },

            get vencimientosFiltrados() {
                const source = this.reporteDetallado ? this.vencimientosRaw : this.vencimientosAgrupados;
                
                const searchFolio = (this.filtrosFolioVenc || '').toLowerCase();
                const selProvs = (this.filtrosProveedoresVenc || []).map(String);
                const selRazones = (this.filtrosRazonesVenc || []).map(String);
                const selPlaces = (this.filtrosPlacesVenc || []).map(String);
                const selDeptos = (this.filtrosDeptosVenc || []).map(String);
                const filterEstatus = this.filtroEstatusVenc;

                return source.filter(v => {
                    // 1. Filtro por estatus a nivel de fila (agrupada o detallada)
                    if (filterEstatus && v.estatusVencimiento !== filterEstatus) return false;

                    // 2. Otros filtros a nivel de solicitudes
                    const itemsToCheck = this.reporteDetallado ? [v] : v.solicitudes;

                    return itemsToCheck.some(item => {
                        const matchFolio = !searchFolio || (item.No_Folio || '').toLowerCase().includes(searchFolio);
                        const matchProv = selProvs.length === 0 || selProvs.includes(String(item.ID_Proveedor));
                        const matchRazon = selRazones.length === 0 || selRazones.includes(String(item.ID_RazonSocial));
                        const matchPlace = selPlaces.length === 0 || selPlaces.includes(String(item.ID_Place));
                        const matchDepto = selDeptos.length === 0 || selDeptos.includes(String(item.ID_Dpto));

                        return matchFolio && matchProv && matchRazon && matchPlace && matchDepto;
                    });
                });
            },

            get resumenVencimientos() {
                const data = this.vencimientosFiltrados;
                const resumen = {
                    vencido: 0,
                    pagoHoy: 0,
                    porVencer: 0,
                    total: 0
                };

                data.forEach(v => {
                    const importe = parseFloat(v.importePorPagar) || 0;
                    resumen.total += importe;
                    
                    if (v.estatusVencimiento === 'Vencido') resumen.vencido += importe;
                    else if (v.estatusVencimiento === 'Pago Hoy') resumen.pagoHoy += importe;
                    else if (v.estatusVencimiento === 'Por Vencer') resumen.porVencer += importe;
                });

                return resumen;
            },

            limpiarFiltrosVencimientos() {
                this.filtrosFolioVenc = '';
                this.filtrosProveedoresVenc = [];
                this.filtrosRazonesVenc = [];
                this.filtrosPlacesVenc = [];
                this.filtrosDeptosVenc = [];
                this.filtroEstatusVenc = '';
                
                if (this.choicesProvVenc) this.choicesProvVenc.removeActiveItems();
                if (this.choicesRazonVenc) this.choicesRazonVenc.removeActiveItems();
                if (this.choicesPlaceVenc) this.choicesPlaceVenc.removeActiveItems();
                if (this.choicesDeptoVenc) this.choicesDeptoVenc.removeActiveItems();
                
                this.currentPageVencimientos = 1;
            },

            initChoicesVencimientos() {
                if (typeof Choices === 'undefined') return;

                const config = { removeItemButton: true, itemSelectText: '', allowHTML: true, shouldSort: false };

                const initOne = (ref, prop, choicesProp) => {
                    const el = this.$refs[ref];
                    if (!el) return;
                    if (this[choicesProp]) this[choicesProp].destroy();
                    this[choicesProp] = new Choices(el, config);
                    el.addEventListener('change', () => {
                        this[prop] = this[choicesProp].getValue(true).map(String);
                        this.currentPageVencimientos = 1;
                    });
                };

                initOne('choicesProvVenc', 'filtrosProveedoresVenc', 'choicesProvVenc');
                initOne('choicesRazonVenc', 'filtrosRazonesVenc', 'choicesRazonVenc');
                initOne('choicesPlaceVenc', 'filtrosPlacesVenc', 'choicesPlaceVenc');
                initOne('choicesDeptoVenc', 'filtrosDeptosVenc', 'choicesDeptoVenc');
            },

            // ============ SOLICITUDES SIN COTIZAR ============

            async cargarSolicitudesSinCotizar() {
                this.cargando = true;
                this.solicitudesSinCotizar = [];
                this.currentPageSinCoti = 1;
                try {
                    const res = await fetch(`${BASE_URL}api/solicitudes/sin-cotizar`);
                    if (res.ok) {
                        const data = await res.json();
                        this.solicitudesSinCotizar = Array.isArray(data.datos) ? data.datos : [];
                        this.totalesSinCoti = data.totales || { cantidad: 0, costo_total: 0 };
                        this.$nextTick(() => this.initChoicesSinCotizar());
                    } else {
                        this.mensaje = 'Error al cargar las solicitudes sin cotizar.';
                        this.error = true;
                    }
                } catch (e) {
                    console.error("Error cargando solicitudes sin cotizar:", e);
                    this.mensaje = 'Error de conexión.';
                    this.error = true;
                } finally {
                    this.cargando = false;
                }
            },

            initChoicesSinCotizar() {
                if (typeof Choices === 'undefined') return;

                const config = { removeItemButton: true, itemSelectText: '', allowHTML: true, shouldSort: false, searchPlaceholderValue: 'Buscar...' };

                const initOne = (ref, prop, choicesProp) => {
                    const el = this.$refs[ref];
                    if (!el) return;
                    if (this[choicesProp]) this[choicesProp].destroy();
                    this[choicesProp] = new Choices(el, config);
                    el.addEventListener('change', () => {
                        this[prop] = this[choicesProp].getValue(true).map(String);
                        this.currentPageSinCoti = 1;
                    });
                };

                initOne('choicesRazonSinCoti', 'filtrosRazonSinCoti', 'choicesRazonSinCoti');
                initOne('choicesComplejoSinCoti', 'filtrosComplejoSinCoti', 'choicesComplejoSinCoti');
                initOne('choicesDeptoSinCoti', 'filtrosDeptoSinCoti', 'choicesDeptoSinCoti');
                initOne('choicesTipoSinCoti', 'filtrosTipoSinCoti', 'choicesTipoSinCoti');

                const elEstado = this.$refs['choicesEstadoSinCoti'];
                if (elEstado) {
                    if (this.choicesEstadoSinCoti) this.choicesEstadoSinCoti.destroy();
                    this.choicesEstadoSinCoti = new Choices(elEstado, config);
                    this.choicesEstadoSinCoti.setChoiceByValue(this.filtrosEstadoSinCoti);
                    elEstado.addEventListener('change', () => {
                        this.filtrosEstadoSinCoti = this.choicesEstadoSinCoti.getValue(true).map(String);
                        this.currentPageSinCoti = 1;
                    });
                }
            },

            get opcionesRazonesSinCoti() {
                return [...new Set(this.solicitudesSinCotizar.map(s => s.RazonSocial).filter(Boolean))];
            },

            get opcionesComplejosSinCoti() {
                return [...new Set(this.solicitudesSinCotizar.map(s => s.Complejo).filter(Boolean))];
            },

            get opcionesDeptosSinCoti() {
                return [...new Set(this.solicitudesSinCotizar.map(s => s.Departamento).filter(Boolean))];
            },

            get solicitudesSinCotizarFiltradas() {
                const source = Array.isArray(this.solicitudesSinCotizar) ? this.solicitudesSinCotizar : [];
                if (source.length === 0) return [];

                const searchFolio = (this.filtroTextoFolioSinCoti || '').trim().toLowerCase();
                const selEstados = (this.filtrosEstadoSinCoti || []).map(String);
                const selRazones = (this.filtrosRazonSinCoti || []).map(String);
                const selComplejos = (this.filtrosComplejoSinCoti || []).map(String);
                const selDeptos = (this.filtrosDeptoSinCoti || []).map(String);
                const selTipos = (this.filtrosTipoSinCoti || []).map(String);

                const fechaIni = this.filtroFechaDesdeSinCoti ? new Date(this.filtroFechaDesdeSinCoti + 'T00:00:00') : null;
                const fechaFin = this.filtroFechaHastaSinCoti ? new Date(this.filtroFechaHastaSinCoti + 'T23:59:59') : null;

                const filtered = source.filter(s => {
                    if (selEstados.length > 0 && !selEstados.includes(String(s.Estado))) return false;
                    if (selRazones.length > 0 && !selRazones.includes(String(s.RazonSocial))) return false;
                    if (selComplejos.length > 0 && !selComplejos.includes(String(s.Complejo))) return false;
                    if (selDeptos.length > 0 && !selDeptos.includes(String(s.Departamento))) return false;
                    if (selTipos.length > 0 && !selTipos.includes(s.Tipo)) return false;

                    if (searchFolio && !(s.No_Folio || '').toLowerCase().includes(searchFolio)) return false;

                    if (s.FechaSolicitud) {
                        const fechaSolic = s.FechaSolicitud.includes(' ')
                            ? new Date(s.FechaSolicitud.replace(' ', 'T'))
                            : new Date(s.FechaSolicitud + 'T00:00:00');
                        if (fechaIni && fechaSolic < fechaIni) return false;
                        if (fechaFin && fechaSolic > fechaFin) return false;
                    }
                    return true;
                });

                return filtered.sort((a, b) => new Date(b.FechaSolicitud || 0) - new Date(a.FechaSolicitud || 0));
            },

            get totalPagesSinCoti() {
                return Math.ceil(this.solicitudesSinCotizarFiltradas.length / this.rowsPerPageSinCoti) || 1;
            },

            get paginatedSinCoti() {
                const filtrados = this.solicitudesSinCotizarFiltradas;
                const start = (this.currentPageSinCoti - 1) * this.rowsPerPageSinCoti;
                return filtrados.slice(start, start + this.rowsPerPageSinCoti);
            },

            get totalCostoSinCoti() {
                return this.solicitudesSinCotizarFiltradas.reduce((acc, s) => acc + (parseFloat(s.CostoTotal) || 0), 0);
            },

            cambiarPaginaSinCoti(page) {
                if (page < 1 || page > this.totalPagesSinCoti) return;
                this.currentPageSinCoti = page;
            },

            limpiarFiltrosSinCoti() {
                const refsChoice = ['choicesEstadoSinCoti', 'choicesRazonSinCoti', 'choicesComplejoSinCoti', 'choicesDeptoSinCoti', 'choicesTipoSinCoti'];
                refsChoice.forEach(r => { if (this[r]) this[r].removeActiveItems(); });
                this.filtroTextoFolioSinCoti = '';
                this.filtroFechaDesdeSinCoti = '';
                this.filtroFechaHastaSinCoti = '';
                this.filtrosEstadoSinCoti = ['Aprobacion Pendiente', 'En espera'];
                this.filtrosRazonSinCoti = [];
                this.filtrosComplejoSinCoti = [];
                this.filtrosDeptoSinCoti = [];
                this.filtrosTipoSinCoti = [];
                this.currentPageSinCoti = 1;
                if (this.choicesEstadoSinCoti && this.choicesEstadoSinCoti.getValue(true).length === 0) {
                    this.choicesEstadoSinCoti.setChoiceByValue(this.filtrosEstadoSinCoti);
                }
            },

            async exportarSolicitudesSinCotizarExcel() {
                const filteredData = this.solicitudesSinCotizarFiltradas;
                if (filteredData.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando Excel de Solicitudes Sin Cotizar...', 'info', 0) : null;
                try {
                    const payload = {
                        datos: filteredData,
                        filtros: {
                            desde: this.filtroFechaDesdeSinCoti,
                            hasta: this.filtroFechaHastaSinCoti,
                            estados: (this.filtrosEstadoSinCoti || []).join(', '),
                            razonesSociales: (this.filtrosRazonSinCoti || []).join(', '),
                            complejos: (this.filtrosComplejoSinCoti || []).join(', '),
                            departamentos: (this.filtrosDeptoSinCoti || []).join(', '),
                            tipos: (this.filtrosTipoSinCoti || []).join(', ')
                        }
                    };

                    const res = await fetch(`${BASE_URL}api/solicitudes/sin-cotizar/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `solicitudes_sin_cotizar_${new Date().toISOString().split('T')[0]}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert("Error al generar el archivo Excel.");
                    }
                } catch (e) {
                    console.error("Error exportarSolicitudesSinCotizarExcel:", e);
                    alert("Error al generar el Excel.");
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            async exportarSolicitudesSinCotizarPdf() {
                const filteredData = this.solicitudesSinCotizarFiltradas;
                if (filteredData.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando PDF de Solicitudes Sin Cotizar...', 'info', 0) : null;
                try {
                    const payload = {
                        datos: filteredData,
                        filtros: {
                            desde: this.filtroFechaDesdeSinCoti,
                            hasta: this.filtroFechaHastaSinCoti,
                            estados: (this.filtrosEstadoSinCoti || []).join(', '),
                            razonesSociales: (this.filtrosRazonSinCoti || []).join(', '),
                            complejos: (this.filtrosComplejoSinCoti || []).join(', '),
                            departamentos: (this.filtrosDeptoSinCoti || []).join(', '),
                            tipos: (this.filtrosTipoSinCoti || []).join(', ')
                        }
                    };

                    const res = await fetch(`${BASE_URL}api/solicitudes/sin-cotizar/exportar-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `solicitudes_sin_cotizar_${new Date().toISOString().split('T')[0]}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) {
                    console.error('Error exportarSolicitudesSinCotizarPdf:', e);
                    alert('Error al generar el PDF.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            // ============ SOLICITUDES REALIZADAS ============
            // A diferencia de los reportes hermanos, aqui TODOS los filtros y la
            // paginacion se resuelven en el servidor: el componente nunca recibe
            // el universo completo, solo la pagina pedida.

            /** Serializa los filtros activos a query string (CSV para los multi-select). */
            _queryStringRealizadas() {
                const f = this.realizadas.filtros;
                const p = new URLSearchParams();
                if (f.folio) p.set('folio', f.folio);
                if (f.fecha_inicio) p.set('fecha_inicio', f.fecha_inicio);
                if (f.fecha_fin) p.set('fecha_fin', f.fecha_fin);
                ['estado', 'razon', 'complejo', 'depto', 'tipo'].forEach(k => {
                    if (Array.isArray(f[k]) && f[k].length) p.set(k, f[k].join(','));
                });
                p.set('page', String(this.realizadas.paginacion.pagina));
                p.set('per_page', String(this.realizadas.paginacion.por_pagina));
                return p.toString();
            },

            async cargarSolicitudesRealizadas() {
                const r = this.realizadas;
                r.cargando = true;
                r.error = false;
                try {
                    const res = await fetch(`${BASE_URL}api/solicitudes/realizadas?${this._queryStringRealizadas()}`);
                    if (!res.ok) throw new Error(`HTTP ${res.status}`);
                    const data = await res.json();
                    r.datos = Array.isArray(data.datos) ? data.datos : [];
                    r.totales = data.totales || { cantidad: 0, costo_total: 0 };
                    r.paginacion = data.paginacion || { pagina: 1, por_pagina: 15, total_registros: 0, total_paginas: 0 };
                    this.$nextTick(() => this.initChoicesRealizadas());
                } catch (e) {
                    console.error('Error cargando solicitudes realizadas:', e);
                    r.datos = [];
                    r.totales = { cantidad: 0, costo_total: 0 };
                    r.mensaje = 'Error de conexión al cargar las solicitudes realizadas.';
                    r.error = true;
                } finally {
                    r.cargando = false;
                }
            },

            initChoicesRealizadas() {
                if (typeof Choices === 'undefined') return;

                const r = this.realizadas;
                const config = { removeItemButton: true, itemSelectText: '', allowHTML: true, shouldSort: false, searchPlaceholderValue: 'Buscar...' };

                // Cada multi-select escribe su seleccion en filtros[k] y recarga
                // la pagina 1 del servidor. Sin preseleccion: vacio = sin filtro.
                const initOne = (ref, key) => {
                    const el = this.$refs[ref];
                    if (!el) return;
                    if (r.choices[key]) {
                        r.choices[key].destroy();
                        r.choices[key] = null;
                    }
                    const inst = new Choices(el, config);
                    r.choices[key] = inst;
                    el.addEventListener('change', () => {
                        r.filtros[key] = inst.getValue(true).map(String);
                        r.paginacion.pagina = 1;
                        this.cargarSolicitudesRealizadas();
                    });
                };

                initOne('choicesEstadoRealizadas', 'estado');
                initOne('choicesRazonRealizadas', 'razon');
                initOne('choicesComplejoRealizadas', 'complejo');
                initOne('choicesDeptoRealizadas', 'depto');
                initOne('choicesTipoRealizadas', 'tipo');
            },

            colorEstadoRealizadas(estado) {
                if (['Cancelada', 'Rechazada', 'Dept_Rechazada'].includes(estado)) return 'bg-red-100 text-red-700';
                if (estado === 'Aprobacion Pendiente') return 'bg-amber-100 text-amber-800';
                if (['En espera', 'Cotizando', 'En revision'].includes(estado)) return 'bg-sky-100 text-sky-800';
                if (['Aprobada', 'Espera_Programacion', 'Programada'].includes(estado)) return 'bg-green-100 text-green-700';
                if (['Por Pagar', 'En Proceso de Pago'].includes(estado)) return 'bg-orange-100 text-orange-700';
                if (estado === 'Pagada') return 'bg-emerald-100 text-emerald-700';
                return 'bg-gray-100 text-gray-600';
            },

            irPaginaRealizadas(page) {
                const p = this.realizadas.paginacion;
                if (page < 1 || (p.total_paginas > 0 && page > p.total_paginas)) return;
                p.pagina = page;
                this.cargarSolicitudesRealizadas();
            },

            limpiarFiltrosRealizadas() {
                const r = this.realizadas;
                r.filtros = { folio: '', fecha_inicio: '', fecha_fin: '', estado: [], razon: [], complejo: [], depto: [], tipo: [] };
                r.paginacion.pagina = 1;
                Object.keys(r.choices).forEach(k => {
                    if (r.choices[k]) {
                        r.choices[k].setChoiceByValue([]);
                        r.choices[k] = null;
                    }
                });
                this.cargarSolicitudesRealizadas();
            },

            /**
             * Los exports NO reciben las filas del navegador: mandan los filtros y
             * el backend re-consulta el conjunto completo, de modo que el archivo
             * nunca se desincroniza de lo que muestra la pantalla.
             */
            _payloadExportRealizadas() {
                return {
                    nombreEmpresa: window.APP_NOMBRE_EMPRESA || '',
                    filtros: {
                        folio: this.realizadas.filtros.folio,
                        fecha_inicio: this.realizadas.filtros.fecha_inicio,
                        fecha_fin: this.realizadas.filtros.fecha_fin,
                        estado: this.realizadas.filtros.estado,
                        razon: this.realizadas.filtros.razon,
                        complejo: this.realizadas.filtros.complejo,
                        depto: this.realizadas.filtros.depto,
                        tipo: this.realizadas.filtros.tipo
                    }
                };
            },

            async _descargarRealizadas(url, nombreArchivo) {
                const r = this.realizadas;
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando archivo de Solicitudes Realizadas...', 'info', 0) : null;
                try {
                    const res = await fetch(`${BASE_URL}${url}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(this._payloadExportRealizadas())
                    });

                    if (!res.ok) {
                        let detalle = 'No se pudo generar el archivo.';
                        try {
                            const ej = await res.json();
                            if (ej && ej.message) detalle = ej.message;
                        } catch (_) { /* respuesta no-JSON */ }
                        throw new Error(detalle);
                    }

                    const blob = await res.blob();
                    const href = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = href;
                    a.download = nombreArchivo;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    window.URL.revokeObjectURL(href);
                } catch (e) {
                    console.error('Error exportando Solicitudes Realizadas:', e);
                    alert(e.message || 'Error al generar el archivo.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            exportarSolicitudesRealizadasExcel() {
                if (this.realizadas.totales.cantidad === 0) {
                    alert('No hay datos para exportar.');
                    return;
                }
                return this._descargarRealizadas(
                    'api/solicitudes/realizadas/exportar-datos',
                    `solicitudes_realizadas_${new Date().toISOString().split('T')[0]}.xlsx`
                );
            },

            exportarSolicitudesRealizadasPdf() {
                if (this.realizadas.totales.cantidad === 0) {
                    alert('No hay datos para exportar.');
                    return;
                }
                return this._descargarRealizadas(
                    'api/solicitudes/realizadas/exportar-pdf',
                    `solicitudes_realizadas_${new Date().toISOString().split('T')[0]}.pdf`
                );
            },

            // ============ SOLICITUDES MANDADAS A COTIZAR ============

            async cargarSolicitudesMandaCoti() {
                // OJO: la ruta no admite query string, se trazan los filtros en el cliente.
                this.cargandoMandaCoti = true;
                this.solicitudesMandaCoti = [];
                this.currentPageMandaCoti = 1;
                try {
                    const res = await fetch(`${BASE_URL}api/solicitudes/manda-cotizar`);
                    if (res.ok) {
                        const data = await res.json();
                        this.solicitudesMandaCoti = Array.isArray(data.datos) ? data.datos : [];
                        this.totalesMandaCoti = data.totales
                            || { cantidad: 0, costo_total: 0, con_evento: 0, sin_evento: 0 };
                        this.$nextTick(() => this.initChoicesMandaCoti());
                    } else {
                        console.error('Error al cargar las solicitudes mandadas a cotizar:', await res.text());
                        this.mensaje = 'Error al cargar las solicitudes mandadas a cotizar.';
                        this.error = true;
                    }
                } catch (e) {
                    console.error('Error cargando solicitudes mandadas a cotizar:', e);
                    this.mensaje = 'Error de conexión.';
                    this.error = true;
                } finally {
                    this.cargandoMandaCoti = false;
                }
            },

            initChoicesMandaCoti() {
                if (typeof Choices === 'undefined') return;

                const config = { removeItemButton: true, itemSelectText: '', allowHTML: true, shouldSort: false, searchPlaceholderValue: 'Buscar...' };

                const initOne = (ref, prop, choicesProp) => {
                    const el = this.$refs[ref];
                    if (!el) return;
                    if (this[choicesProp]) this[choicesProp].destroy();
                    this[choicesProp] = new Choices(el, config);
                    el.addEventListener('change', () => {
                        this[prop] = this[choicesProp].getValue(true).map(String);
                        this.currentPageMandaCoti = 1;
                    });
                };

                initOne('choicesRazonMandaCoti', 'filtrosRazonMandaCoti', 'choicesRazonMandaCoti');
                initOne('choicesComplejoMandaCoti', 'filtrosComplejoMandaCoti', 'choicesComplejoMandaCoti');
                initOne('choicesDeptoMandaCoti', 'filtrosDeptoMandaCoti', 'choicesDeptoMandaCoti');
                initOne('choicesTipoMandaCoti', 'filtrosTipoMandaCoti', 'choicesTipoMandaCoti');
                initOne('choicesEstadoMandaCoti', 'filtrosEstadoMandaCoti', 'choicesEstadoMandaCoti');
                initOne('choicesOrigenMandaCoti', 'filtrosOrigenMandaCoti', 'choicesOrigenMandaCoti');
            },

            // --- Opciones dinamicas derivadas de los datos cargados ---

            get opcionesRazonesMandaCoti() {
                return [...new Set(this.solicitudesMandaCoti.map(s => s.RazonSocial).filter(Boolean))];
            },

            get opcionesComplejosMandaCoti() {
                return [...new Set(this.solicitudesMandaCoti.map(s => s.Complejo).filter(Boolean))];
            },

            get opcionesDeptosMandaCoti() {
                return [...new Set(this.solicitudesMandaCoti.map(s => s.Departamento).filter(Boolean))];
            },

            get opcionesEstadosMandaCoti() {
                return [...new Set(this.solicitudesMandaCoti.map(s => s.Estado).filter(Boolean))];
            },

            get opcionesTiposMandaCoti() {
                return [...new Set(this.solicitudesMandaCoti.map(s => s.Tipo).filter(Boolean))];
            },

            get opcionesOrigenesMandaCoti() {
                return [...new Set(this.solicitudesMandaCoti.map(s => s.Origen).filter(Boolean))];
            },

            // OJO: el filtro de periodo se hace por COMPARACION DE STRINGS, nunca con new Date().
            // 'YYYY-MM-DD HH:MM:SS' no es una fecha conforme ES2020: Safari devuelve Invalid Date
            // y las comparaciones contra NaN dan false, por lo que las filas se colarian sin
            // filtrar, en silencio. Como el formato es de longitud fija, el orden lexicografico
            // equivale al cronologico.
            get solicitudesMandaCotiFiltradas() {
                const source = Array.isArray(this.solicitudesMandaCoti) ? this.solicitudesMandaCoti : [];

                const searchFolio = (this.filtroTextoFolioMandaCoti || '').trim().toLowerCase();
                const desde = this.filtroFechaDesdeMandaCoti || '';
                const hasta = this.filtroFechaHastaMandaCoti || '';
                const selEstados = (this.filtrosEstadoMandaCoti || []).map(String);
                const selRazones = (this.filtrosRazonMandaCoti || []).map(String);
                const selComplejos = (this.filtrosComplejoMandaCoti || []).map(String);
                const selDeptos = (this.filtrosDeptoMandaCoti || []).map(String);
                const selTipos = (this.filtrosTipoMandaCoti || []).map(String);
                const selOrigenes = (this.filtrosOrigenMandaCoti || []).map(String);

                const filtered = source.filter(s => {
                    if (selEstados.length > 0 && !selEstados.includes(String(s.Estado))) return false;
                    if (selRazones.length > 0 && !selRazones.includes(String(s.RazonSocial))) return false;
                    if (selComplejos.length > 0 && !selComplejos.includes(String(s.Complejo))) return false;
                    if (selDeptos.length > 0 && !selDeptos.includes(String(s.Departamento))) return false;
                    if (selTipos.length > 0 && !selTipos.includes(String(s.Tipo))) return false;
                    if (selOrigenes.length > 0 && !selOrigenes.includes(String(s.Origen))) return false;

                    if (searchFolio && !(s.No_Folio || '').toLowerCase().includes(searchFolio)) return false;

                    const f = (s.FechaMandaCotizar || '').slice(0, 19);
                    if (desde && f < desde + ' 00:00:00') return false;
                    if (hasta && f > hasta + ' 23:59:59') return false;

                    return true;
                });

                // Orden descendente por fecha de envio a cotizar. localeCompare sobre este
                // formato equivale al orden cronologico. Array.sort es estable (ES2019), asi que
                // los empates conservan el orderBy del servidor: resultado determinista.
                return filtered.sort((a, b) => (b.FechaMandaCotizar || '').localeCompare(a.FechaMandaCotizar || ''));
            },

            get totalPagesMandaCoti() {
                return Math.ceil(this.solicitudesMandaCotiFiltradas.length / this.rowsPerPageMandaCoti) || 1;
            },

            get paginatedMandaCoti() {
                const filtrados = this.solicitudesMandaCotiFiltradas;
                const start = (this.currentPageMandaCoti - 1) * this.rowsPerPageMandaCoti;
                return filtrados.slice(start, start + this.rowsPerPageMandaCoti);
            },

            get totalCostoMandaCoti() {
                return this.solicitudesMandaCotiFiltradas.reduce((acc, s) => acc + (parseFloat(s.CostoTotal) || 0), 0);
            },

            cambiarPaginaMandaCoti(page) {
                if (page < 1 || page > this.totalPagesMandaCoti) return;
                this.currentPageMandaCoti = page;
            },

            limpiarFiltrosMandaCoti() {
                ['choicesEstadoMandaCoti', 'choicesRazonMandaCoti', 'choicesComplejoMandaCoti',
                    'choicesDeptoMandaCoti', 'choicesTipoMandaCoti', 'choicesOrigenMandaCoti'].forEach(r => {
                    if (this[r]) this[r].removeActiveItems();
                });
                this.filtroTextoFolioMandaCoti = '';
                this.filtroFechaDesdeMandaCoti = '';
                this.filtroFechaHastaMandaCoti = '';
                // Vuelve a VACIO: este reporte no preselecciona estados (a diferencia del hermano).
                this.filtrosEstadoMandaCoti = [];
                this.filtrosRazonMandaCoti = [];
                this.filtrosComplejoMandaCoti = [];
                this.filtrosDeptoMandaCoti = [];
                this.filtrosTipoMandaCoti = [];
                this.filtrosOrigenMandaCoti = [];
                this.currentPageMandaCoti = 1;
            },

            _payloadFiltrosMandaCoti() {
                return {
                    desde: this.filtroFechaDesdeMandaCoti,
                    hasta: this.filtroFechaHastaMandaCoti,
                    estados: (this.filtrosEstadoMandaCoti || []).join(', '),
                    razonesSociales: (this.filtrosRazonMandaCoti || []).join(', '),
                    complejos: (this.filtrosComplejoMandaCoti || []).join(', '),
                    departamentos: (this.filtrosDeptoMandaCoti || []).join(', '),
                    tipos: (this.filtrosTipoMandaCoti || []).join(', '),
                    origenes: (this.filtrosOrigenMandaCoti || []).join(', '),
                    folios: (this.filtroTextoFolioMandaCoti || '').trim()
                };
            },

            _nombreEmpresaMandaCoti() {
                // window.APP_NOMBRE_EMPRESA no esta definido en ninguna vista del proyecto, asi que
                // siempre resuelve a undefined. Si mandamos '' el controlador NO cae a su valor
                // por defecto (?? solo dispara con null) y el encabezado saldria vacio.
                // Mismo valor por defecto que usa el backend.
                return window.APP_NOMBRE_EMPRESA || 'Grupo MBM';
            },

            async exportarSolicitudesMandaCotiExcel() {
                const filteredData = this.solicitudesMandaCotiFiltradas;
                if (filteredData.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando Excel de Solicitudes Mandadas a Cotizar...', 'info', 0) : null;
                try {
                    // Se envia exactamente el subconjunto filtrado: el exportador no re-filtra.
                    const payload = {
                        datos: filteredData,
                        filtros: this._payloadFiltrosMandaCoti(),
                        nombreEmpresa: this._nombreEmpresaMandaCoti()
                    };

                    const res = await fetch(`${BASE_URL}api/solicitudes/manda-cotizar/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `solicitudes_manda_cotizar_${new Date().toISOString().split('T')[0]}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert("Error al generar el archivo Excel.");
                    }
                } catch (e) {
                    console.error("Error exportarSolicitudesMandaCotiExcel:", e);
                    alert("Error al generar el Excel.");
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            async exportarSolicitudesMandaCotiPdf() {
                const filteredData = this.solicitudesMandaCotiFiltradas;
                if (filteredData.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando PDF de Solicitudes Mandadas a Cotizar...', 'info', 0) : null;
                try {
                    const payload = {
                        datos: filteredData,
                        filtros: this._payloadFiltrosMandaCoti(),
                        nombreEmpresa: this._nombreEmpresaMandaCoti()
                    };

                    const res = await fetch(`${BASE_URL}api/solicitudes/manda-cotizar/exportar-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `solicitudes_manda_cotizar_${new Date().toISOString().split('T')[0]}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) {
                    console.error('Error exportarSolicitudesMandaCotiPdf:', e);
                    alert('Error al generar el PDF.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            // ============ REPORTE REQUISICIONES PAGADAS ============

            async cargarPagosRealizados() {
                this.cargando = true;
                this.pagosRealizados = [];
                this.currentPagePagosRealizados = 1;
                try {
                    const params = new URLSearchParams();
                    if (this.filtroFechaInicioPagosRealizados) params.set('fecha_inicio', this.filtroFechaInicioPagosRealizados);
                    if (this.filtroFechaFinPagosRealizados) params.set('fecha_fin', this.filtroFechaFinPagosRealizados);
                    const queryString = params.toString() ? '?' + params.toString() : '';
                    const res = await fetch(`${BASE_URL}api/reportes/pagos-realizados${queryString}`);
                    if (res.ok) {
                        const data = await res.json();
                        this.pagosRealizados = Array.isArray(data.datos) ? data.datos : [];
                        this.totalesPagosRealizados = data.totales || { cantidad: 0, total_general: 0 };
                        this.$nextTick(() => this.initChoicesPagosRealizados());
                    } else {
                        console.error('Error al cargar el reporte de requisiciones pagadas:', await res.text());
                        this.mensaje = 'Error al cargar el reporte de requisiciones pagadas.';
                        this.error = true;
                    }
                } catch (e) {
                    console.error('Error cargando requisiciones pagadas:', e);
                    this.mensaje = 'Error de conexión.';
                    this.error = true;
                } finally {
                    this.cargando = false;
                }
            },

            initChoicesPagosRealizados() {
                if (typeof Choices === 'undefined') return;

                const config = { removeItemButton: true, itemSelectText: '', allowHTML: true, shouldSort: false, placeholder: true, placeholderValue: 'Seleccione...', searchPlaceholderValue: 'Buscar...' };

                const initOne = (ref, prop, choicesProp) => {
                    const el = this.$refs[ref];
                    if (!el) return;
                    try {
                        if (this[choicesProp]) this[choicesProp].destroy();
                        this[choicesProp] = new Choices(el, config);
                        el.addEventListener('change', () => {
                            this[prop] = this[choicesProp].getValue(true).map(String);
                            this.currentPagePagosRealizados = 1;
                        });
                    } catch (e) {
                        console.error('Error inicializando Choices en ' + ref + ':', e);
                    }
                };

                initOne('choicesRazonPagosRealizados', 'filtrosRazonPagosRealizados', 'choicesRazonPagosRealizados');
                initOne('choicesComplejoPagosRealizados', 'filtrosComplejoPagosRealizados', 'choicesComplejoPagosRealizados');
                initOne('choicesDeptosPagosRealizados', 'filtrosDeptosPagosRealizados', 'choicesDeptosPagosRealizados');
                initOne('choicesUsuarioPagosRealizados', 'filtrosUsuarioPagosRealizados', 'choicesUsuarioPagosRealizados');
                initOne('choicesFormaPagoPagosRealizados', 'filtrosFormaPagoPagosRealizados', 'choicesFormaPagoPagosRealizados');
                initOne('choicesTipoPagosRealizados', 'filtrosTipoPagosRealizados', 'choicesTipoPagosRealizados');
            },

            _uniqOpcionesRealizados(campo) {
                const arr = Array.isArray(this.pagosRealizados) ? this.pagosRealizados : [];
                return [...new Set(arr.map(s => (s && s[campo] ? String(s[campo]).trim() : '')).filter(v => v && v.toLowerCase() !== 'n/a'))];
            },

            get opcionesRazonesPagosRealizados() {
                return this._uniqOpcionesRealizados('RazonSocial');
            },

            get opcionesComplejosPagosRealizados() {
                return this._uniqOpcionesRealizados('Complejo');
            },

            get opcionesDeptosPagosRealizados() {
                return this._uniqOpcionesRealizados('Departamento');
            },

            get opcionesUsuariosPagosRealizados() {
                return this._uniqOpcionesRealizados('Usuario');
            },

            get opcionesFormasPagoPagosRealizados() {
                return this._uniqOpcionesRealizados('FormaPago');
            },

            get pagosRealizadosFiltradas() {
                const source = Array.isArray(this.pagosRealizados) ? this.pagosRealizados : [];
                if (source.length === 0) return [];

                const searchFolio = (this.filtroTextoFolioPagosRealizados || '').trim().toLowerCase();
                const selRazones = (this.filtrosRazonPagosRealizados || []).map(String);
                const selComplejos = (this.filtrosComplejoPagosRealizados || []).map(String);
                const selDeptos = (this.filtrosDeptosPagosRealizados || []).map(String);
                const selUsuarios = (this.filtrosUsuarioPagosRealizados || []).map(String);
                const selFormas = (this.filtrosFormaPagoPagosRealizados || []).map(String);
                const selTipos = (this.filtrosTipoPagosRealizados || []).map(String);

                const filtered = source.filter(s => {
                    if (selRazones.length > 0 && !selRazones.includes(String(s.RazonSocial))) return false;
                    if (selComplejos.length > 0 && !selComplejos.includes(String(s.Complejo))) return false;
                    if (selDeptos.length > 0 && !selDeptos.includes(String(s.Departamento))) return false;
                    if (selUsuarios.length > 0 && !selUsuarios.includes(String(s.Usuario))) return false;
                    if (selFormas.length > 0 && !selFormas.includes(String(s.FormaPago))) return false;
                    if (selTipos.length > 0 && !selTipos.includes(s.Tipo)) return false;

                    if (searchFolio && !(s.No_Folio || '').toLowerCase().includes(searchFolio)) return false;
                    return true;
                });

                return filtered.sort((a, b) => new Date(a.FechaSolicitud || 0) - new Date(b.FechaSolicitud || 0));
            },

            get totalPagesPagosRealizados() {
                return Math.ceil(this.pagosRealizadosFiltradas.length / this.rowsPerPagePagosRealizados) || 1;
            },

            get paginatedPagosRealizados() {
                const filtrados = this.pagosRealizadosFiltradas;
                const start = (this.currentPagePagosRealizados - 1) * this.rowsPerPagePagosRealizados;
                return filtrados.slice(start, start + this.rowsPerPagePagosRealizados);
            },

            get totalGeneralPagosRealizados() {
                return this.pagosRealizadosFiltradas.reduce((acc, s) => acc + (parseFloat(s.TotalRequisicion) || 0), 0);
            },

            cambiarPaginaPagosRealizados(page) {
                if (page < 1 || page > this.totalPagesPagosRealizados) return;
                this.currentPagePagosRealizados = page;
            },

            limpiarFiltrosPagosRealizados() {
                const refsChoice = ['choicesRazonPagosRealizados', 'choicesComplejoPagosRealizados', 'choicesDeptosPagosRealizados', 'choicesUsuarioPagosRealizados', 'choicesFormaPagoPagosRealizados', 'choicesTipoPagosRealizados'];
                refsChoice.forEach(r => { if (this[r]) this[r].removeActiveItems(); });
                this.filtroTextoFolioPagosRealizados = '';
                this.filtrosRazonPagosRealizados = [];
                this.filtrosComplejoPagosRealizados = [];
                this.filtrosDeptosPagosRealizados = [];
                this.filtrosUsuarioPagosRealizados = [];
                this.filtrosFormaPagoPagosRealizados = [];
                this.filtrosTipoPagosRealizados = [];
                this.filtroFechaInicioPagosRealizados = '';
                this.filtroFechaFinPagosRealizados = '';
                this.currentPagePagosRealizados = 1;
                this.cargarPagosRealizados();
            },

            abrirModalFechaCorteRealizados(tipo) {
                this.tipoExportacionPagosRealizados = tipo || 'excel';
                this.fechaCorteExport = new Date().toISOString().split('T')[0];
                this.modalFechaCorteAbierto = true;
            },

            cerrarModalFechaCorteRealizados() {
                this.modalFechaCorteAbierto = false;
            },

            async confirmarExportacionPagosRealizados() {
                if (!this.fechaCorteExport) {
                    alert('Selecciona una fecha de corte.');
                    return;
                }
                const corte = this.fechaCorteExport;
                const datos = this.pagosRealizadosFiltradas.filter(s => {
                    if (!s.FechaMasReciente) return true;
                    return String(s.FechaMasReciente) <= corte;
                });
                if (datos.length === 0) {
                    alert('No hay requisiciones que entren dentro de la fecha de corte seleccionada.');
                    return;
                }

                this.modalFechaCorteAbierto = false;
                if (this.tipoExportacionPagosRealizados === 'excel') {
                    await this.exportarPagosRealizadosExcel(datos, corte);
                } else {
                    await this.exportarPagosRealizadosPdf(datos, corte);
                }
            },

            async exportarPagosRealizadosExcel(datos, fechaCorte) {
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando Excel de Requisiciones Pagadas...', 'info', 0) : null;
                try {
                    const payload = {
                        datos,
                        fechaCorte,
                        fecha_inicio: this.filtroFechaInicioPagosRealizados || '',
                        fecha_fin: this.filtroFechaFinPagosRealizados || '',
                        nombreEmpresa: window.APP_NOMBRE_EMPRESA || '',
                        filtros: {
                            razonesSociales: (this.filtrosRazonPagosRealizados || []).join(', '),
                            complejos: (this.filtrosComplejoPagosRealizados || []).join(', '),
                            departamentos: (this.filtrosDeptosPagosRealizados || []).join(', '),
                            usuarios: (this.filtrosUsuarioPagosRealizados || []).join(', '),
                            formasPago: (this.filtrosFormaPagoPagosRealizados || []).join(', '),
                            tipos: (this.filtrosTipoPagosRealizados || []).join(', ')
                        }
                    };

                    const res = await fetch(`${BASE_URL}api/reportes/pagos-realizados/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `pagos_realizados_${new Date().toISOString().split('T')[0]}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert("Error al generar el archivo Excel.");
                    }
                } catch (e) {
                    console.error("Error exportarPagosRealizadosExcel:", e);
                    alert("Error al generar el Excel.");
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            async exportarPagosRealizadosPdf(datos, fechaCorte) {
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando PDF de Requisiciones Pagadas...', 'info', 0) : null;
                try {
                    const payload = {
                        datos,
                        fechaCorte,
                        fecha_inicio: this.filtroFechaInicioPagosRealizados || '',
                        fecha_fin: this.filtroFechaFinPagosRealizados || '',
                        nombreEmpresa: window.APP_NOMBRE_EMPRESA || '',
                        filtros: {
                            razonesSociales: (this.filtrosRazonPagosRealizados || []).join(', '),
                            complejos: (this.filtrosComplejoPagosRealizados || []).join(', '),
                            departamentos: (this.filtrosDeptosPagosRealizados || []).join(', '),
                            usuarios: (this.filtrosUsuarioPagosRealizados || []).join(', '),
                            formasPago: (this.filtrosFormaPagoPagosRealizados || []).join(', '),
                            tipos: (this.filtrosTipoPagosRealizados || []).join(', ')
                        }
                    };

                    const res = await fetch(`${BASE_URL}api/reportes/pagos-realizados/exportar-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `pagos_realizados_${new Date().toISOString().split('T')[0]}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) {
                    console.error('Error exportarPagosRealizadosPdf:', e);
                    alert('Error al generar el PDF.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },


            async cargarPagosPendientes() {
                this.cargando = true;
                this.pagosPendientes = [];
                this.currentPagePagosPend = 1;
                try {
                    const res = await fetch(`${BASE_URL}api/reportes/pagos-pendientes`);
                    if (res.ok) {
                        const data = await res.json();
                        this.pagosPendientes = Array.isArray(data.datos) ? data.datos : [];
                        this.totalesPagosPend = data.totales || { cantidad: 0, total_general: 0, saldo_total: 0 };
                        this.$nextTick(() => this.initChoicesPagosPendientes());
                    } else {
                        console.error('Error al cargar el reporte de pagos pendientes:', await res.text());
                        this.mensaje = 'Error al cargar el reporte de pagos pendientes.';
                        this.error = true;
                    }
                } catch (e) {
                    console.error('Error cargando pagos pendientes:', e);
                    this.mensaje = 'Error de conexión.';
                    this.error = true;
                } finally {
                    this.cargando = false;
                }
            },

            initChoicesPagosPendientes() {
                if (typeof Choices === 'undefined') return;

                const config = { removeItemButton: true, itemSelectText: '', allowHTML: true, shouldSort: false, placeholder: true, placeholderValue: 'Seleccione...', searchPlaceholderValue: 'Buscar...' };

                const initOne = (ref, prop, choicesProp) => {
                    const el = this.$refs[ref];
                    if (!el) return;
                    try {
                        if (this[choicesProp]) this[choicesProp].destroy();
                        this[choicesProp] = new Choices(el, config);
                        el.addEventListener('change', () => {
                            this[prop] = this[choicesProp].getValue(true).map(String);
                            this.currentPagePagosPend = 1;
                        });
                    } catch (e) {
                        console.error('Error inicializando Choices en ' + ref + ':', e);
                    }
                };

                initOne('choicesRazonPagosPend', 'filtrosRazonPagosPend', 'choicesRazonPagosPend');
                initOne('choicesComplejoPagosPend', 'filtrosComplejoPagosPend', 'choicesComplejoPagosPend');
                initOne('choicesDeptosPagosPend', 'filtrosDeptosPagosPend', 'choicesDeptosPagosPend');
                initOne('choicesUsuarioPagosPend', 'filtrosUsuarioPagosPend', 'choicesUsuarioPagosPend');
                initOne('choicesFormaPagoPagosPend', 'filtrosFormaPagoPagosPend', 'choicesFormaPagoPagosPend');
                initOne('choicesTipoPagosPend', 'filtrosTipoPagosPend', 'choicesTipoPagosPend');
                initOne('choicesEstadoPagosPend', 'filtrosEstadoPagosPend', 'choicesEstadoPagosPend');
            },

            _uniqOpciones(campo) {
                const arr = Array.isArray(this.pagosPendientes) ? this.pagosPendientes : [];
                return [...new Set(arr.map(s => (s && s[campo] ? String(s[campo]).trim() : '')).filter(v => v && v.toLowerCase() !== 'n/a'))];
            },

            get opcionesRazonesPagosPend() {
                return this._uniqOpciones('RazonSocial');
            },

            get opcionesComplejosPagosPend() {
                return this._uniqOpciones('Complejo');
            },

            get opcionesDeptosPagosPend() {
                return this._uniqOpciones('Departamento');
            },

            get opcionesUsuariosPagosPend() {
                return this._uniqOpciones('Usuario');
            },

            get opcionesFormasPagoPagosPend() {
                return this._uniqOpciones('FormaPago');
            },

            get opcionesEstadosPagosPend() {
                const arr = Array.isArray(this.pagosPendientes) ? this.pagosPendientes : [];
                return [...new Set(arr.map(s => (s.EstadoOC || s.Estado || '').trim()).filter(v => v && v.toLowerCase() !== 'n/a'))];
            },

            get pagosPendientesFiltradas() {
                const source = Array.isArray(this.pagosPendientes) ? this.pagosPendientes : [];
                if (source.length === 0) return [];

                const searchFolio = (this.filtroTextoFolioPagosPend || '').trim().toLowerCase();
                const selRazones = (this.filtrosRazonPagosPend || []).map(String);
                const selComplejos = (this.filtrosComplejoPagosPend || []).map(String);
                const selDeptos = (this.filtrosDeptosPagosPend || []).map(String);
                const selUsuarios = (this.filtrosUsuarioPagosPend || []).map(String);
                const selFormas = (this.filtrosFormaPagoPagosPend || []).map(String);
                const selTipos = (this.filtrosTipoPagosPend || []).map(String);
                const selEstados = (this.filtrosEstadoPagosPend || []).map(String);

                                const filtered = source.filter(s => {
                    if (selRazones.length > 0 && !selRazones.includes(String(s.RazonSocial))) return false;
                    if (selComplejos.length > 0 && !selComplejos.includes(String(s.Complejo))) return false;
                    if (selDeptos.length > 0 && !selDeptos.includes(String(s.Departamento))) return false;
                    if (selUsuarios.length > 0 && !selUsuarios.includes(String(s.Usuario))) return false;
                    if (selFormas.length > 0 && !selFormas.includes(String(s.FormaPago))) return false;
                    if (selTipos.length > 0 && !selTipos.includes(s.Tipo)) return false;
                    if (selEstados.length > 0 && !selEstados.includes(String(s.EstadoOC || s.Estado))) return false;

                    if (searchFolio && !(s.No_Folio || '').toLowerCase().includes(searchFolio)) return false;
                    return true;
                });

                return filtered.sort((a, b) => new Date(a.FechaSolicitud || 0) - new Date(b.FechaSolicitud || 0));
            },

            get totalPagesPagosPend() {
                return Math.ceil(this.pagosPendientesFiltradas.length / this.rowsPerPagePagosPend) || 1;
            },

            get paginatedPagosPend() {
                const filtrados = this.pagosPendientesFiltradas;
                const start = (this.currentPagePagosPend - 1) * this.rowsPerPagePagosPend;
                return filtrados.slice(start, start + this.rowsPerPagePagosPend);
            },

            get totalGeneralPagosPend() {
                return this.pagosPendientesFiltradas.reduce((acc, s) => acc + (parseFloat(s.TotalRequisicion) || 0), 0);
            },

            get saldoTotalPagosPend() {
                const total = this.pagosPendientesFiltradas.reduce((acc, s) => acc + (parseFloat(s.SaldoCredito) || 0), 0);
                return Math.round(total * 100) / 100;
            },

            cambiarPaginaPagosPend(page) {
                if (page < 1 || page > this.totalPagesPagosPend) return;
                this.currentPagePagosPend = page;
            },

            limpiarFiltrosPagosPend() {
                const refsChoice = ['choicesRazonPagosPend', 'choicesComplejoPagosPend', 'choicesDeptosPagosPend', 'choicesUsuarioPagosPend', 'choicesFormaPagoPagosPend', 'choicesTipoPagosPend', 'choicesEstadoPagosPend'];
                refsChoice.forEach(r => { if (this[r]) this[r].removeActiveItems(); });
                this.filtroTextoFolioPagosPend = '';
                this.filtrosRazonPagosPend = [];
                this.filtrosComplejoPagosPend = [];
                this.filtrosDeptosPagosPend = [];
                this.filtrosUsuarioPagosPend = [];
                this.filtrosFormaPagoPagosPend = [];
                this.filtrosTipoPagosPend = [];
                this.filtrosEstadoPagosPend = [];
                this.agruparPorDepartamento = false;
                this.currentPagePagosPend = 1;
            },

            abrirModalFechaCorte(tipo) {
                this.tipoExportacionPagosPend = tipo || 'excel';
                this.fechaCorteExport = new Date().toISOString().split('T')[0];
                this.modalFechaCorteAbierto = true;
            },

            cerrarModalFechaCorte() {
                this.modalFechaCorteAbierto = false;
            },

            abrirModalFechaCorteGlobal(tipo) {
                this.tipoExportacionGlobal = tipo || 'excel';
                this.fechaCorteGlobal = new Date().toISOString().split('T')[0];
                this.modalFechaCorteGlobalAbierto = true;
            },

            cerrarModalFechaCorteGlobal() {
                this.modalFechaCorteGlobalAbierto = false;
            },

            async confirmarExportacionPagosPendientes() {
                if (!this.fechaCorteExport) {
                    alert('Selecciona una fecha de corte.');
                    return;
                }
                const corte = this.fechaCorteExport;
                const datos = this.pagosPendientesFiltradas.filter(s => {
                    if (!s.FechaMasReciente) return true;
                    return String(s.FechaMasReciente) <= corte;
                });
                if (datos.length === 0) {
                    alert('No hay requisiciones que entren dentro de la fecha de corte seleccionada.');
                    return;
                }
                this.modalFechaCorteAbierto = false;
                if (this.tipoExportacionPagosPend === 'excel') {
                    await this.exportarPagosPendientesExcel(datos, corte);
                } else {
                    await this.exportarPagosPendientesPdf(datos, corte);
                }
            },

            async exportarPagosPendientesExcel(datos, fechaCorte) {
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando Excel de Pagos Pendientes...', 'info', 0) : null;
                try {
                    const payload = {
                        datos,
                        fechaCorte,
                        filtros: {
                            razonesSociales: (this.filtrosRazonPagosPend || []).join(', '),
                            complejos: (this.filtrosComplejoPagosPend || []).join(', '),
                            departamentos: (this.filtrosDeptosPagosPend || []).join(', '),
                            usuarios: (this.filtrosUsuarioPagosPend || []).join(', '),
                            formasPago: (this.filtrosFormaPagoPagosPend || []).join(', '),
                            tipos: (this.filtrosTipoPagosPend || []).join(', '),
                            estados: (this.filtrosEstadoPagosPend || []).join(', ')
                        }
                    };

                    const res = await fetch(`${BASE_URL}api/reportes/pagos-pendientes/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `pagos_pendientes_${new Date().toISOString().split('T')[0]}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert("Error al generar el archivo Excel.");
                    }
                } catch (e) {
                    console.error("Error exportarPagosPendientesExcel:", e);
                    alert("Error al generar el Excel.");
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            async exportarPagosPendientesPdf(datos, fechaCorte) {
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando PDF de Pagos Pendientes...', 'info', 0) : null;
                try {
                    const payload = {
                        datos,
                        fechaCorte,
                        filtros: {
                            razonesSociales: (this.filtrosRazonPagosPend || []).join(', '),
                            complejos: (this.filtrosComplejoPagosPend || []).join(', '),
                            departamentos: (this.filtrosDeptosPagosPend || []).join(', '),
                            usuarios: (this.filtrosUsuarioPagosPend || []).join(', '),
                            formasPago: (this.filtrosFormaPagoPagosPend || []).join(', '),
                            tipos: (this.filtrosTipoPagosPend || []).join(', '),
                            estados: (this.filtrosEstadoPagosPend || []).join(', ')
                        }
                    };

                    const res = await fetch(`${BASE_URL}api/reportes/pagos-pendientes/exportar-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `pagos_pendientes_${new Date().toISOString().split('T')[0]}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) {
                    console.error('Error exportarPagosPendientesPdf:', e);
                    alert('Error al generar el PDF.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            get pagosPendientesGlobalAgrupado() {
                const fuente = Array.isArray(this.pagosPendientesFiltradas) ? this.pagosPendientesFiltradas : [];
                const corte = this.fechaCorteGlobal || null;
                const map = new Map();
                for (const r of fuente) {
                    if (corte && r.FechaMasReciente && String(r.FechaMasReciente) > corte) continue;
                    const prov = (r.Proveedor || '—').trim() || '—';
                    const razon = (r.RazonSocial || '—').trim() || '—';
                    const complejo = (r.Complejo || '—').trim() || '—';
                    const dpto = (r.Departamento || '—').trim() || '—';
                    const key = `${prov}||${razon}||${complejo}||${dpto}`;
                    let g = map.get(key);
                    if (!g) {
                        g = { Proveedor: prov, RazonSocial: razon, Complejo: complejo, Departamento: dpto, Total: 0 };
                        map.set(key, g);
                    }
                    g.Total += parseFloat(r.TotalRequisicion) || 0;
                }
                const arr = [...map.values()].map(g => ({ ...g, Total: Math.round(g.Total * 100) / 100 }));
                arr.sort((a, b) => a.Proveedor.localeCompare(b.Proveedor) || a.RazonSocial.localeCompare(b.RazonSocial) || a.Complejo.localeCompare(b.Complejo) || a.Departamento.localeCompare(b.Departamento));
                return arr;
            },

            get pagosPendientesGlobalAgrupadoPorDepartamento() {
                const fuente = Array.isArray(this.pagosPendientesFiltradas) ? this.pagosPendientesFiltradas : [];
                const corte = this.fechaCorteGlobal || null;
                const map = new Map();
                for (const r of fuente) {
                    if (corte && r.FechaMasReciente && String(r.FechaMasReciente) > corte) continue;
                    const prov = (r.Proveedor || '—').trim() || '—';
                    const razon = (r.RazonSocial || '—').trim() || '—';
                    const complejo = (r.Complejo || '—').trim() || '—';
                    const dpto = (r.Departamento || '—').trim() || '—';
                    const key = `${dpto}||${prov}||${razon}||${complejo}`;
                    let g = map.get(key);
                    if (!g) {
                        g = { Proveedor: prov, RazonSocial: razon, Complejo: complejo, Departamento: dpto, Total: 0 };
                        map.set(key, g);
                    }
                    g.Total += parseFloat(r.TotalRequisicion) || 0;
                }
                const arr = [...map.values()].map(g => ({ ...g, Total: Math.round(g.Total * 100) / 100 }));
                arr.sort((a, b) => a.Departamento.localeCompare(b.Departamento) || a.Proveedor.localeCompare(b.Proveedor) || a.RazonSocial.localeCompare(b.RazonSocial) || a.Complejo.localeCompare(b.Complejo));
                return arr;
            },

            async confirmarExportacionPagosPendientesGlobal() {
                if (!this.fechaCorteGlobal) {
                    alert('Selecciona una fecha de corte.');
                    return;
                }
                const corte = this.fechaCorteGlobal;
                // Los getters ya filtran por corte
                const datos = this.agruparPorDepartamento
                    ? this.pagosPendientesGlobalAgrupadoPorDepartamento
                    : this.pagosPendientesGlobalAgrupado;
                if (datos.length === 0) {
                    alert('No hay datos que entren dentro de la fecha de corte seleccionada.');
                    return;
                }
                this.modalFechaCorteGlobalAbierto = false;
                if (this.tipoExportacionGlobal === 'excel') {
                    await this.exportarPagosPendientesGlobalExcel(datos, corte);
                } else {
                    await this.exportarPagosPendientesGlobalPdf(datos, corte);
                }
            },

            async exportarPagosPendientesGlobalExcel(datos, fechaCorte) {
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando Excel Global de Pagos Pendientes...', 'info', 0) : null;
                try {
                    const payload = {
                        datos,
                        fechaCorte,
                        agruparPor: this.agruparPorDepartamento ? 'departamento' : 'proveedor',
                        filtros: {
                            razonesSociales: (this.filtrosRazonPagosPend || []).join(', '),
                            complejos: (this.filtrosComplejoPagosPend || []).join(', '),
                            departamentos: (this.filtrosDeptosPagosPend || []).join(', '),
                            usuarios: (this.filtrosUsuarioPagosPend || []).join(', '),
                            formasPago: (this.filtrosFormaPagoPagosPend || []).join(', '),
                            tipos: (this.filtrosTipoPagosPend || []).join(', '),
                            estados: (this.filtrosEstadoPagosPend || []).join(', ')
                        }
                    };
                    const res = await fetch(`${BASE_URL}api/reportes/pagos-pendientes/global/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `pagos_pendientes_global_${new Date().toISOString().split('T')[0]}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert("Error al generar el archivo Excel Global.");
                    }
                } catch (e) {
                    console.error("Error exportarPagosPendientesGlobalExcel:", e);
                    alert("Error al generar el Excel Global.");
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            async exportarPagosPendientesGlobalPdf(datos, fechaCorte) {
                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando PDF Global de Pagos Pendientes...', 'info', 0) : null;
                try {
                    const payload = {
                        datos,
                        fechaCorte,
                        agruparPor: this.agruparPorDepartamento ? 'departamento' : 'proveedor',
                        filtros: {
                            razonesSociales: (this.filtrosRazonPagosPend || []).join(', '),
                            complejos: (this.filtrosComplejoPagosPend || []).join(', '),
                            departamentos: (this.filtrosDeptosPagosPend || []).join(', '),
                            usuarios: (this.filtrosUsuarioPagosPend || []).join(', '),
                            formasPago: (this.filtrosFormaPagoPagosPend || []).join(', '),
                            tipos: (this.filtrosTipoPagosPend || []).join(', '),
                            estados: (this.filtrosEstadoPagosPend || []).join(', ')
                        }
                    };
                    const res = await fetch(`${BASE_URL}api/reportes/pagos-pendientes/global/exportar-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });
                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `pagos_pendientes_global_${new Date().toISOString().split('T')[0]}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF Global.');
                    }
                } catch (e) {
                    console.error('Error exportarPagosPendientesGlobalPdf:', e);
                    alert('Error al generar el PDF Global.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            get totalPagesVencimientos() {
                return Math.ceil(this.vencimientosFiltrados.length / this.rowsPerPageVencimientos) || 1;
            },

            get paginatedVencimientos() {
                const start = (this.currentPageVencimientos - 1) * this.rowsPerPageVencimientos;
                return this.vencimientosFiltrados.slice(start, start + this.rowsPerPageVencimientos);
            },

            get hayExcedidosVencimientos() {
                return this.vencimientosFiltrados.some(v => (v.importeExcedido || 0) > 0);
            },

            get mesesSeleccionados() {
                if (!this.meses || this.meses.length === 0) return [];
                const nombres = {
                    1: 'Enero', 2: 'Febrero', 3: 'Marzo', 4: 'Abril', 5: 'Mayo', 6: 'Junio',
                    7: 'Julio', 8: 'Agosto', 9: 'Septiembre', 10: 'Octubre', 11: 'Noviembre', 12: 'Diciembre'
                };
                // Ordenar numéricamente y devolver objeto con id y nombre
                return [...this.meses].map(Number).sort((a,b) => a-b).map(m => ({ id: m, nombre: nombres[m] }));
            },

            cambiarPaginaVencimientos(page) {
                if (page < 1 || page > this.totalPagesVencimientos) return;
                this.currentPageVencimientos = page;
            },

            get movimientosFiltrados() {
                if (!Array.isArray(this.movimientosProveedor)) return [];
                
                const search = (this.filtroTextoMovimientos || '').toLowerCase();
                const selectedPlaces = (this.idPlace || []).map(String);
                
                // Convertimos límites de fecha a objetos Date si existen
                const fechaIni = this.fechaInicioMovimientos ? new Date(this.fechaInicioMovimientos + 'T00:00:00') : null;
                const fechaFin = this.fechaFinMovimientos ? new Date(this.fechaFinMovimientos + 'T23:59:59') : null;

                return this.movimientosProveedor.filter(m => {
                    if (!m) return false;
                    // 1. Filtro de Texto (Folio o Proveedor)
                    const matchText = !search || 
                                     (m.No_Folio || '').toLowerCase().includes(search) || 
                                     (m.ProveedorNombre || '').toLowerCase().includes(search);
                    
                    // 2. Filtro de Complejo (Place)
                    let matchPlace = true;
                    if (selectedPlaces.length > 0) {
                        matchPlace = selectedPlaces.includes(String(m.ID_Place));
                    }

                    // 3. Filtro de Rango de Fechas
                    let matchFecha = true;
                    if (m.Fecha) {
                        // Forzamos la interpretación local si m.Fecha es solo fecha (YYYY-MM-DD)
                        const fechaString = m.Fecha.includes(' ') ? m.Fecha : m.Fecha + 'T00:00:00';
                        const fechaMov = new Date(fechaString);
                        
                        if (fechaIni && fechaMov < fechaIni) matchFecha = false;
                        if (fechaFin && fechaMov > fechaFin) matchFecha = false;
                    }

                    return matchText && matchPlace && matchFecha;
                });
            },

            get totalPagesMovimientos() {
                const filtrados = this.movimientosFiltrados;
                return Math.ceil(filtrados.length / this.rowsPerPageMovimientos) || 1;
            },

            get paginatedMovimientos() {
                const filtrados = this.movimientosFiltrados;
                const start = (this.currentPageMovimientos - 1) * this.rowsPerPageMovimientos;
                const end = start + this.rowsPerPageMovimientos;
                return filtrados.slice(start, end);
            },

            cambiarPaginaMovimientos(page) {
                if (page < 1 || page > this.totalPagesMovimientos) return;
                this.currentPageMovimientos = page;
            },

            async exportarMovimientosExcel() {
                if (this.movimientosFiltrados.length === 0) {
                    alert("No hay movimientos para exportar con los filtros actuales.");
                    return;
                }

                const notif = typeof mostrarNotificacion !== 'undefined' ? mostrarNotificacion('Generando Reporte de Movimientos...', 'info', 0) : null;
                
                try {
                    const payload = {
                        titulo: 'Reporte Pagado/Por Pagar Detallado',
                        filtros: {
                            texto: this.filtroTextoMovimientos,
                            desde: this.fechaInicioMovimientos,
                            hasta: this.fechaFinMovimientos,
                            complejos: (this.idPlace || []).length > 0 ? this.todosPlaces.filter(p => this.idPlace.includes(String(p.ID_Place))).map(p => p.Nombre).join(', ') : 'Todos'
                        },
                        datos: this.movimientosFiltrados
                    };

                    const res = await fetch(`${BASE_URL}api/historic/exportar-movimientos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `movimientos_proveedor_${new Date().toISOString().split('T')[0]}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert("Error al generar el archivo Excel.");
                    }
                } catch (e) {
                    console.error("Error en exportarMovimientosExcel:", e);
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },
            
            async mostrarVerMovimiento(idSolicitud) {
                const divMovimientos = document.getElementById('div-movimientos');
                const divVencimientos = document.getElementById('div-vencimientos');
                const divVerMov = document.getElementById('div-ver-movimiento');
                const divVerVenc = document.getElementById('div-ver-vencimiento');
                
                const detMov = document.getElementById('detalles-movimiento-solicitud');
                const detVenc = document.getElementById('detalles-vencimiento-solicitud');

                if (divMovimientos) divMovimientos.classList.add('hidden');
                if (divVencimientos) divVencimientos.classList.add('hidden');
                
                if (divVerMov) divVerMov.classList.remove('hidden');
                if (divVerVenc) divVerVenc.classList.remove('hidden');

                const detallesContainer = detMov || detVenc;
                if (!detallesContainer) return;
                
                detallesContainer.innerHTML = '<p class="text-center p-8 text-gray-500">Cargando detalles completos...</p>';

                try {
                    // Obtenemos el registro base que ya tiene info de OrdenCompra
                    let base = this.movimientosProveedor.find(mov => mov.ID_Solicitud == idSolicitud);
                    
                    // Si no está en movimientos, buscamos en vencimientos
                    if (!base && this.vencimientosRaw) {
                        const vBase = this.vencimientosRaw.find(v => v.ID_Solicitud == idSolicitud);
                        if (vBase) {
                            base = {
                                ...vBase,
                                OrdenEstado: vBase.EstadoOrden,
                                OrdenFecha: vBase.FechaOrden,
                                // Estos podrían no venir en vencimientosRaw, pero se sacarán de 'data' luego
                            };
                        }
                    }
                    
                    // Obtenemos los detalles de productos y archivos
                    const data = await SendDataEnd(`api/solicitud/details/${idSolicitud}`);
                    if (data.error) throw new Error(data.error);

                    // Normalización: Si base no tiene info de OrdenCompra pero 'data' sí (vía Rest.php)
                    if (data.OrdenCompra) {
                        if (!base) base = {};
                        base.ID_OrdenCompra = data.OrdenCompra.ID_OrdenCompra;
                        base.OrdenEstado = data.OrdenCompra.Estado;
                        base.OrdenFecha = data.OrdenCompra.Fecha;
                        base.FechaRefPago = data.OrdenCompra.FechaRefPago;
                        base.FechaPagoRealizado = data.OrdenCompra.FechaPagoRealizado;
                        base.File_Factura = data.OrdenCompra.File_Factura;
                        base.File_Comprobante = data.OrdenCompra.File_Comprobante;
                    }

                    // Fetch adicional del proveedor para tener info completa (RFC, Correo, Clabe, etc)
                    let infoProv = null;
                    if (data.ID_Proveedor) {
                        try {
                            const resProv = await fetch(`${BASE_URL}api/provider/${data.ID_Proveedor}`);
                            if (resProv.ok) infoProv = await resProv.json();
                        } catch (e) { console.warn("No se pudo cargar info extra del proveedor"); }
                    }

                    const format = (val) => parseFloat(val || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });

                    // CONSTRUCCIÓN DEL HTML MODULAR (3 BLOQUES APILADOS - MINIMALISTA CON ICONOS Y FONDO GRIS)
                    let html = `
                        <div class="space-y-4 mb-10">
                            <!-- MODULO 1: SOLICITUD -->
                            <div class="bg-gray-50 border border-gray-200 rounded-xl p-6 transition-all shadow-sm">
                                <h4 class="text-[12px] font-bold text-gray-400 uppercase tracking-[0.2em] border-b border-gray-200 pb-3 mb-5 flex items-center gap-2">
                                    <svg class="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                    Información de Solicitud
                                </h4>
                                <div class="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-5">
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-gray-400 uppercase font-bold">Folio y Fecha</p>
                                        <p class="text-s font-bold text-gray-700 font-mono">${data.No_Folio} <span class="font-normal text-gray-400 ml-1">/ ${data.Fecha}</span></p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Estado</p>
                                        <p class="text-[12px] font-extrabold text-blue-500 uppercase tracking-tighter">${data.Estado}</p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Solicitante</p>
                                        <p class="text-s text-gray-600 font-medium">${data.UsuarioNombre || 'N/A'}</p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Método de Pago</p>
                                        <p class="text-s text-gray-600 font-medium">${data.MetodoPago == 0 ? 'Contado' : 'Crédito'}</p>
                                    </div>
                                    <div class="md:col-span-2 flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Departamento y Unidad</p>
                                        <p class="text-s text-gray-600">${data.DepartamentoNombre} <span class="text-gray-300 mx-1">|</span> <span class="text-black-500 font-light">${data.UnidadOperativaNombre || ''}</span></p>
                                    </div>
                                    <div class="md:col-span-2 flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Complejo</p>
                                        <p class="text-s text-gray-600">${data.PlaceNombre || data.Complejo || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            <!-- MODULO 2: ORDEN DE COMPRA -->
                            <div class="bg-gray-50 border border-gray-200 rounded-xl p-6 transition-all shadow-sm">
                                <h4 class="text-[12px] font-bold text-black-500 uppercase tracking-[0.2em] border-b border-gray-200 pb-3 mb-5 flex items-center gap-2">
                                    <svg class="w-3.5 h-3.5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    Orden de Compra y Pagos
                                </h4>
                                ${base && (base.ID_OrdenCompra || base.ID_Cotizacion) ? `
                                    <div class="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-5">
                                        <div class="flex flex-col gap-1">
                                            <p class="text-[10px] text-black-500 uppercase font-bold">Estado Orden</p>
                                            <p class="text-[12px] font-extrabold text-orange-500 uppercase tracking-tighter">${base.OrdenEstado || 'N/A'}</p>
                                        </div>
                                        <div class="flex flex-col gap-1">
                                            <p class="text-[10px] text-black-500 uppercase font-bold">Fecha Orden</p>
                                            <p class="text-s text-gray-600 font-medium">${base.OrdenFecha || 'N/A'}</p>
                                        </div>
                                        <div class="flex flex-col gap-1">
                                            <p class="text-[10px] text-black-500 uppercase font-bold">Ref. Programación</p>
                                            <p class="text-s text-gray-600 font-medium">${base.FechaRefPago || '—'}</p>
                                        </div>
                                        <div class="flex flex-col gap-1">
                                            <p class="text-[10px] text-black-500 uppercase font-bold">Pago Realizado</p>
                                            <p class="text-s font-bold ${base.FechaPagoRealizado ? 'text-green-500' : 'text-black-500 italic'}">${base.FechaPagoRealizado || 'Pendiente'}</p>
                                        </div>
                                        <div class="md:col-span-4 flex items-center gap-4 pt-2 border-t border-gray-200">
                                            <p class="text-[10px] text-black-500 uppercase font-bold tracking-widest">Documentación:</p>
                                            <div class="flex gap-4">
                                                <span class="text-[12px] font-bold ${base.File_Factura ? 'text-green-600' : 'text-gray-300'}">FACTURA ${base.File_Factura ? '✓' : '✗'}</span>
                                                <span class="text-[12px] font-bold ${base.File_Comprobante ? 'text-green-600' : 'text-gray-300'}">COMPROBANTE ${base.File_Comprobante ? '✓' : '✗'}</span>
                                            </div>
                                        </div>
                                    </div>
                                ` : `
                                    <p class="text-s text-black-500 italic font-light tracking-wide">No se ha generado una Orden de Compra para esta solicitud aún.</p>
                                `}
                            </div>

                            <!-- MODULO 3: PROVEEDOR -->
                            <div class="bg-gray-50 border border-gray-200 rounded-xl p-6 transition-all shadow-sm">
                                <h4 class="text-[12px] font-bold text-black-500 uppercase tracking-[0.2em] border-b border-gray-200 pb-3 mb-5 flex items-center gap-2">
                                    <svg class="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                                    Detalles del Proveedor
                                </h4>
                                <div class="grid grid-cols-1 md:grid-cols-4 gap-x-8 gap-y-5">
                                    <div class="md:col-span-2 flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Razón Social</p>
                                        <p class="text-sm font-bold text-gray-800 tracking-tight">${data.RazonSocialNombre || 'N/A'}</p>
                                    </div>
                                    <div class="md:col-span-2 flex flex-col gap-1 items-end justify-center">
                                        <p class="text-[10px] text-black-500 uppercase font-bold mb-1 tracking-widest text-gray-600">Importe Total</p>
                                        <p class="text-2xl font-black text-gray-800 tracking-tighter drop-shadow-sm">${format(data.cotizacion?.Total || 0)}</p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">RFC</p>
                                        <p class="text-s text-gray-600 font-medium">${infoProv?.RFC || 'N/A'}</p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Banco</p>
                                        <p class="text-s text-gray-600 font-medium">${infoProv?.Banco || 'N/A'}</p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-black-500 uppercase font-bold">Cuenta / CLABE</p>
                                        <p class="text-[11px] text-gray-500 font-mono">${infoProv?.Cuenta || 'N/A'}</p>
                                        <p class="text-[12px] text-black-500 font-mono tracking-tighter">${infoProv?.Clabe || ''}</p>
                                    </div>
                                    <div class="flex flex-col gap-1">
                                        <p class="text-[10px] text-gray-400 uppercase font-bold">Contacto</p>
                                        <p class="text-s text-gray-600">${infoProv?.Nombre_Contacto || '—'}</p>
                                        <p class="text-[12px] text-gray-400 font-bold">${infoProv?.Tel_Contacto || ''}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;

                    // CONTINUACIÓN DE LA VISTA (TABLAS, COMENTARIOS, ADJUNTOS)

                    html += generarComentariosHtml(data);
                    html += generarProductosServiciosHTML(data);

                    if (data.ComentariosUser) {
                        html += `
                            <div class="mt-6 p-4 border rounded-lg bg-gray-50 border-gray-200">
                                <h4 class="text-md font-bold text-gray-800 mb-2 uppercase text-xs tracking-wider border-b pb-1">Comentarios o referencias del Usuario</h4>
                                <p class="text-gray-700 whitespace-pre-wrap text-sm italic">${data.ComentariosUser}</p>
                            </div>`;
                    }

                    html += generarSeccionAdjuntos(data);

                    detallesContainer.innerHTML = html;
                } catch (error) {
                    console.error('Error al cargar detalles del movimiento:', error);
                    detallesContainer.innerHTML = `<p class="text-center p-8 text-red-500 font-bold">No se pudieron cargar los detalles: ${error.message}</p>`;
                }
            },

            regresarAMovimientos() {
                const divVerMov = document.getElementById('div-ver-movimiento');
                const divVerVenc = document.getElementById('div-ver-vencimiento');
                const divMovimientos = document.getElementById('div-movimientos');
                const divVencimientos = document.getElementById('div-vencimientos');
                
                if (divVerMov) divVerMov.classList.add('hidden');
                if (divVerVenc) divVerVenc.classList.add('hidden');
                if (divMovimientos) divMovimientos.classList.remove('hidden');
                if (divVencimientos) divVencimientos.classList.remove('hidden');
            },

            async mostrarDetalleMandaCoti(solicitud) {
                const idSolicitud = solicitud && solicitud.ID_Solicitud;
                if (!idSolicitud) return;

                const divMandaCoti = document.getElementById('div-manda-coti');
                const divVer = document.getElementById('div-ver-mandacoti');
                const detallesContainer = document.getElementById('detalles-mandacoti-solicitud');

                if (!detallesContainer) return;

                if (divMandaCoti) divMandaCoti.classList.add('hidden');
                if (divVer) divVer.classList.remove('hidden');

                detallesContainer.innerHTML = '<p class="text-center p-8 text-gray-500">Cargando detalles...</p>';

                try {
                    const data = await SendDataEnd(`api/solicitud/details/${idSolicitud}`);
                    if (data.error) throw new Error(data.error);

                    let html = generarDetallesSolicitudHTML(data, { soloLectura: true });

                    html += generarComentariosHtml(data);

                    html += generarProductosServiciosHTML(data);

                    if (data.ComentariosUser) {
                        html += `
                            <div class="mt-6 p-4 border rounded-lg bg-gray-100 border-gray-800">
                                <h4 class="text-md font-bold text-gray-800 mb-2">Comentarios o referencias</h4>
                                <p class="text-gray-800 whitespace-pre-wrap">${data.ComentariosUser}</p>
                            </div>`;
                    }

                    html += generarSeccionAdjuntos(data);

                    detallesContainer.innerHTML = html;
                } catch (error) {
                    console.error('Error al cargar detalles de solicitud mandada a cotizar:', error);
                    detallesContainer.innerHTML = `<p class="text-center p-8 text-red-500 font-bold">No se pudieron cargar los detalles: ${error.message}</p>`;
                }
            },

            regresarAMandaCoti() {
                const divVer = document.getElementById('div-ver-mandacoti');
                const divMandaCoti = document.getElementById('div-manda-coti');

                if (divVer) divVer.classList.add('hidden');
                if (divMandaCoti) divMandaCoti.classList.remove('hidden');
            },

            limpiarFiltrosMovimientos() {
                this.filtroTextoMovimientos = '';
                this.idPlace = [];
                const now = new Date();
                const curYear = now.getFullYear();
                
                // Reiniciar rango a todo el año actual
                this.fechaInicioMovimientos = `${curYear}-01-01`;
                this.fechaFinMovimientos = `${curYear}-12-31`;

                if (this.choicesPlaces) {
                    this.choicesPlaces.removeActiveItems();
                }

                this.cargarMovimientosProveedor();
            },

            get placesFiltrados() {
                if (!this.idRazonSocial) return [];
                return this.todosPlaces.filter(p => String(p.ID_RazonSocial) === String(this.idRazonSocial));
            },

            get departamentosAgrupados() {
                let fuente = [...this.departamentos];
                if (this.pantalla === 'cuentas') fuente = [...this.departamentosBancos];
                if (this.pantalla === 'completo') fuente = [...this.departamentosCompleto];

                // 1. Filtrar Unidades Operativas con presupuesto > 0 (si no es bancos)
                if (this.pantalla === 'presupuesto') {
                    fuente = fuente.filter(d => parseFloat(d.totales?.asignado || 0) > 0);
                } else if (this.pantalla === 'solo_presupuesto') {
                    fuente = fuente.filter(d => parseFloat(d.totales?.asignado || 0) > 0);
                } else if (this.pantalla === 'solo_ejecutado') {
                    fuente = fuente.filter(d => parseFloat(d.totales?.ejecutado || 0) > 0);
                } else if (this.pantalla === 'completo') {
                    fuente = fuente.filter(d => parseFloat(d.presupuesto?.asignado || 0) > 0);
                }

                const rsGrupos = [];
                if (this.pantalla === 'presupuesto' || this.pantalla === 'completo') this.hayExcedidos = false;

                const crearTotales = () => {
                    if (this.pantalla === 'cuentas') return { inicial: 0, final: 0, usado: 0, porcentaje: 0 };
                    if (this.pantalla === 'completo') return { pAsignado: 0, pComprometido: 0, pEjecutado: 0, pGastado: 0, bInicial: 0, bFinal: 0, pDisponible: 0, pExcedido: 0, pPorcentaje: 0 };
                    return { asignado: 0, comprometido: 0, ejecutado: 0, disponible: 0, excedido: 0, porcentaje: 0, importesPorMes: {} };
                };

                const sumar = (totales, d) => {
                    if (this.pantalla === 'cuentas') {
                        totales.inicial += parseFloat(d.totales?.inicial || 0);
                        totales.final += parseFloat(d.totales?.final || 0);
                        totales.usado += parseFloat(d.totales?.usado || 0);
                    } else if (this.pantalla === 'completo') {
                        totales.pAsignado += parseFloat(d.presupuesto?.asignado || 0);
                        totales.pComprometido += parseFloat(d.presupuesto?.comprometido || 0);
                        totales.pEjecutado += parseFloat(d.presupuesto?.ejecutado || 0);
                        totales.pGastado += parseFloat(d.presupuesto?.gastado || 0);
                    } else {
                        const src = d.totales || d;
                        totales.asignado += parseFloat(src.asignado || 0);
                        totales.comprometido += parseFloat(src.comprometido || 0);
                        totales.ejecutado += parseFloat(src.ejecutado || 0);

                        // SUMAR DESGLOSE MENSUAL
                        if (d.importesPorMes) {
                            if (!totales.importesPorMes) totales.importesPorMes = {};
                            for (const mesId in d.importesPorMes) {
                                totales.importesPorMes[mesId] = (totales.importesPorMes[mesId] || 0) + parseFloat(d.importesPorMes[mesId]);
                            }
                        }
                    }
                };

                const calc = (totales) => {
                    if (this.pantalla === 'cuentas') {
                        totales.porcentaje = totales.inicial > 0 ? Math.round((totales.usado / totales.inicial) * 100 * 100) / 100 : 0;
                    } else if (this.pantalla === 'presupuesto') {
                        const totalGasto = totales.comprometido + totales.ejecutado;
                        if (totalGasto > totales.asignado) {
                            totales.disponible = 0;
                            totales.excedido = totalGasto - totales.asignado;
                            this.hayExcedidos = true;
                        } else {
                            totales.disponible = totales.asignado - totalGasto;
                            totales.excedido = 0;
                        }
                        totales.porcentaje = totales.asignado > 0 ? Math.round((totalGasto / totales.asignado) * 100 * 100) / 100 : 0;
                    } else if (this.pantalla === 'completo') {
                        if (totales.pGastado > totales.pAsignado) {
                            totales.pDisponible = 0;
                            totales.pExcedido = totales.pGastado - totales.pAsignado;
                            this.hayExcedidos = true;
                        } else {
                            totales.pDisponible = totales.pAsignado - totales.pGastado;
                            totales.pExcedido = 0;
                        }
                        totales.pPorcentaje = totales.pAsignado > 0 ? Math.round((totales.pGastado / totales.pAsignado) * 100 * 100) / 100 : 0;
                    }
                };

                fuente.forEach(d => {
                    const rsNombre = d.RazonSocialNombre || 'Sin Razón Social';
                    const segNombre = d.SegmentoNombre || 'Sin Segmento';
                    const placeNombre = d.PlaceNombre || 'Sin Place';

                    // CLONAMOS EL OBJETO para no mutar el array original 'this.departamentos'
                    const uniClon = { ...d };
                    
                    // Lógica especial para 'solo_presupuesto' / 'solo_ejecutado': Agrupar detalles por etiqueta (partida)
                    if ((this.pantalla === 'solo_presupuesto' || this.pantalla === 'solo_ejecutado') && uniClon.detalles) {
                        const campoVal = this.pantalla === 'solo_presupuesto' ? 'asignado' : 'ejecutado';
                        const partidasAgrupadas = [];
                        uniClon.importesPorMes = {}; 
                        uniClon.detalles.forEach(det => {
                            let partida = partidasAgrupadas.find(p => p.etiqueta === det.etiqueta);
                            if (!partida) {
                                partida = { 
                                    etiqueta: det.etiqueta, 
                                    es_manual: det.es_manual,
                                    asignado: 0, 
                                    ejecutado: 0,
                                    importesPorMes: {} 
                                };
                                partidasAgrupadas.push(partida);
                            }
                            const m = parseFloat(det[campoVal] || 0);
                            partida[campoVal] += m;
                            partida.importesPorMes[det.mes] = m;

                            // Acumular al nivel de unidad operativa
                            uniClon.importesPorMes[det.mes] = (uniClon.importesPorMes[det.mes] || 0) + m;
                        });
                        uniClon.detalles = partidasAgrupadas.filter(p => p[campoVal] > 0);
                    } else if (uniClon.detalles) {
                        // Filtrado normal para otras pantallas
                        uniClon.detalles = uniClon.detalles.filter(det => parseFloat(det.asignado || 0) > 0);
                    }

                    let rs = rsGrupos.find(g => g.nombre === rsNombre);
                    if (!rs) {
                        rs = { nombre: rsNombre, segmentos: [], totales: crearTotales() };
                        rsGrupos.push(rs);
                    }
                    sumar(rs.totales, uniClon);
                    
                    if (this.pantalla === 'completo') {
                        rs.totales.bInicial += parseFloat(uniClon.bancos?.inicial || 0);
                        rs.totales.bFinal += parseFloat(uniClon.bancos?.final || 0);
                    }

                    let seg = rs.segmentos.find(s => s.nombre === segNombre);
                    if (!seg) {
                        seg = { nombre: segNombre, complejos: [], totales: crearTotales() };
                        rs.segmentos.push(seg);
                    }
                    sumar(seg.totales, uniClon);

                    let complex = seg.complejos.find(c => c.nombre === placeNombre);
                    if (!complex) {
                        complex = { nombre: placeNombre, departamentos: [], totales: crearTotales() };
                        seg.complejos.push(complex);
                    }
                    sumar(complex.totales, uniClon);

                    complex.departamentos.push(uniClon);
                });

                // Detectar importes excedidos en todos los niveles, incluyendo partidas (detalles).
                // La columna debe aparecer si CUALQUIER partida supera el 100% de ejecución,
                // aunque el total agregado de la unidad no se exceda.
                const detectarExcedidos = (nodo) => {
                    if (!nodo) return;
                    if (parseFloat(nodo.totales?.excedido || 0) > 0) this.hayExcedidos = true;
                    if (Array.isArray(nodo.detalles)) {
                        nodo.detalles.forEach(d => {
                            if (parseFloat(d.excedido ?? d.exce ?? 0) > 0) this.hayExcedidos = true;
                        });
                    }
                    ['segmentos', 'complejos', 'departamentos'].forEach(k => {
                        if (Array.isArray(nodo[k])) nodo[k].forEach(child => detectarExcedidos(child));
                    });
                };

                rsGrupos.forEach(rs => {
                    calc(rs.totales);
                    rs.segmentos.forEach(seg => {
                        calc(seg.totales);
                        seg.complejos.forEach(c => calc(c.totales));
                    });
                    if (this.pantalla === 'presupuesto' || this.pantalla === 'completo') {
                        detectarExcedidos(rs);
                    }
                });

                // Calcular Totales Generales Consolidados (incluyendo meses)
                const granTotal = crearTotales();
                rsGrupos.forEach(rs => {
                    if (this.pantalla === 'completo') {
                        granTotal.pAsignado += rs.totales.pAsignado;
                        granTotal.pComprometido += rs.totales.pComprometido;
                        granTotal.pEjecutado += rs.totales.pEjecutado;
                        granTotal.pGastado += rs.totales.pGastado;
                        granTotal.bInicial += rs.totales.bInicial;
                        granTotal.bFinal += rs.totales.bFinal;
                    } else if (this.pantalla === 'cuentas') {
                        granTotal.inicial += rs.totales.inicial;
                        granTotal.final += rs.totales.final;
                        granTotal.usado += rs.totales.usado;
                    } else {
                        granTotal.asignado += rs.totales.asignado;
                        granTotal.comprometido += rs.totales.comprometido;
                        granTotal.ejecutado += rs.totales.ejecutado;
                        if (rs.totales.importesPorMes) {
                            for (const mesId in rs.totales.importesPorMes) {
                                granTotal.importesPorMes[mesId] = (granTotal.importesPorMes[mesId] || 0) + rs.totales.importesPorMes[mesId];
                            }
                        }
                    }
                });

                if (this.pantalla === 'completo') {
                    if (granTotal.pGastado > granTotal.pAsignado) {
                        granTotal.pDisponible = 0;
                        granTotal.pExcedido = granTotal.pGastado - granTotal.pAsignado;
                    } else {
                        granTotal.pDisponible = granTotal.pAsignado - granTotal.pGastado;
                        granTotal.pExcedido = 0;
                    }
                    granTotal.pPorcentaje = granTotal.pAsignado > 0 ? Math.round((granTotal.pGastado / granTotal.pAsignado) * 100 * 100) / 100 : 0;
                }

                this.totalesGeneralesCalculados = granTotal;

                return rsGrupos;
            },

            async cargarComparativo() {
                if (this.pantalla === 'cuentas') return this.cargarComparativoBancos();
                if (this.pantalla === 'completo') return this.cargarReporteCompleto();

                if (!this.verGlobal && (!this.idPlace || this.idPlace.length === 0 || !this.anio || this.meses.length === 0)) return;

                const stringMeses = this.meses.join(',');
                this.cargando = true;
                this.departamentos = [];
                this.departamentosOriginales = [];
                this.mensaje = '';

                const targetPlaceId = this.verGlobal ? 0 : (Array.isArray(this.idPlace) ? this.idPlace.join(',') : this.idPlace);

                try {
                    const endpoint = (this.pantalla === 'solo_presupuesto' || this.pantalla === 'solo_ejecutado') 
                                    ? 'api/presupuesto/comparativo-mensual' 
                                    : 'api/presupuesto/comparativo';

                    const res = await fetch(`${BASE_URL}${endpoint}/${targetPlaceId}/${this.anio}/${stringMeses}`);

                    if (res.ok) {
                        const data = await res.json();
                        this.departamentosOriginales = data.departamentos || [];
                        this.departamentos = [...this.departamentosOriginales];
                        this.totalesGenerales = data.totales_generales || this.getTotalesCero();
                        
                        this.extraerGruposUnicos();
                        this.$nextTick(() => this.initChoicesFiltros());
                    } else {
                        this.mensaje = 'Error al cargar los datos del servidor.';
                        this.error = true;
                    }
                } catch (e) {
                    console.error("Error cargando comparativo:", e);
                    this.mensaje = 'Error de conexión.';
                    this.error = true;
                } finally {
                    this.cargando = false;
                }
            },

            async cargarComparativoBancos() {
                if (!this.verGlobal && (!this.idPlace || this.idPlace.length === 0 || !this.anio || this.meses.length === 0)) return;
                const stringMeses = this.meses.join(',');
                this.cargando = true;
                this.departamentosBancos = [];
                const targetPlaceId = this.verGlobal ? 0 : (Array.isArray(this.idPlace) ? this.idPlace.join(',') : this.idPlace);

                try {
                    const res = await fetch(`${BASE_URL}api/bancos/comparativo/${targetPlaceId}/${this.anio}/${stringMeses}`);
                    if (res.ok) {
                        const data = await res.json();
                        this.departamentosBancos = data.razones || [];
                    }
                } catch (e) { console.error(e); }
                finally { this.cargando = false; }
            },

            async cargarReporteCompleto() {
                if (!this.verGlobal && (!this.idPlace || this.idPlace.length === 0 || !this.anio || this.meses.length === 0)) return;
                const stringMeses = this.meses.join(',');
                this.cargando = true;
                this.departamentosCompleto = [];
                const targetPlaceId = this.verGlobal ? 0 : (Array.isArray(this.idPlace) ? this.idPlace.join(',') : this.idPlace);

                try {
                    const res = await fetch(`${BASE_URL}api/reporte/completo/${targetPlaceId}/${this.anio}/${stringMeses}`);
                    if (res.ok) {
                        const data = await res.json();
                        this.departamentosOriginales = data.departamentos || [];
                        this.departamentosCompleto = data.departamentos || [];

                        this.extraerGruposUnicos();
                        this.$nextTick(() => this.initChoicesFiltros());
                    }
                } catch (e) { console.error(e); }
                finally { this.cargando = false; }
            },

            async cargarGlobal() {
                this.idRazonSocial = '';
                this.idPlace = [];
                this.departamentos = [];
                this.departamentosBancos = [];
                this.departamentosCompleto = [];
                this.departamentosOriginales = [];
                
                if (this.choicesDpto) {
                    this.choicesDpto.destroy();
                    this.choicesDpto = null;
                }
                if (this.choicesPlaces) {
                    this.choicesPlaces.destroy();
                    this.choicesPlaces = null;
                }

                await this.cargarComparativo();
            },

            async exportarSoloPresupuestoExcel() {
                if (this.departamentos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }
                
                const notif = typeof mostrarNotificacion !== 'undefined' ? mostrarNotificacion('Generando Excel de Presupuesto Asignado...', 'info', 0) : null;
                try {
                    const payload = {
                        titulo: 'Presupuesto Asignado',
                        pantalla: this.pantalla,
                        campo: 'asignado',
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        mesesSeleccionados: this.mesesSeleccionados
                    };

                    const res = await fetch(`${BASE_URL}api/presupuesto/exportar-mensual-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `presupuesto_asignado_${this.anio}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }
                } catch (e) { console.error(e); }
                finally { if (notif && typeof notif.click === 'function') notif.click(); }
            },

            async generarSoloPresupuestoPdf() {
                if (this.departamentos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const rsNombre = (!this.verGlobal && this.idRazonSocial)
                    ? (this.razonesSociales.find(r => r.ID_RazonSocial === this.idRazonSocial)?.Nombre || '')
                    : 'Consolidado Global';

                const notif = typeof mostrarNotificacion !== 'undefined' ? mostrarNotificacion('Generando PDF de Presupuesto Asignado...', 'info', 0) : null;
                try {
                    const payload = {
                        titulo: 'Presupuesto Asignado',
                        pantalla: this.pantalla,
                        campo: 'asignado',
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        mesesSeleccionados: this.mesesSeleccionados,
                        nombreEmpresa: rsNombre
                    };

                    const res = await fetch(`${BASE_URL}api/presupuesto/exportar-mensual-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `presupuesto_asignado_${this.anio}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) { console.error(e); }
                finally { if (notif && typeof notif.click === 'function') notif.click(); }
            },

            async generarSoloEjecutadoPdf() {
                if (this.departamentos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const rsNombre = (!this.verGlobal && this.idRazonSocial)
                    ? (this.razonesSociales.find(r => r.ID_RazonSocial === this.idRazonSocial)?.Nombre || '')
                    : 'Consolidado Global';

                const notif = typeof mostrarNotificacion !== 'undefined' ? mostrarNotificacion('Generando PDF de Importe Ejecutado...', 'info', 0) : null;
                try {
                    const payload = {
                        titulo: 'Importe Ejecutado',
                        pantalla: this.pantalla,
                        campo: 'ejecutado',
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        mesesSeleccionados: this.mesesSeleccionados,
                        nombreEmpresa: rsNombre
                    };

                    const res = await fetch(`${BASE_URL}api/presupuesto/exportar-mensual-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `importe_ejecutado_${this.anio}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) { console.error(e); }
                finally { if (notif && typeof notif.click === 'function') notif.click(); }
            },

            async exportarSoloEjecutadoExcel() {
                if (this.departamentos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }
                
                const notif = typeof mostrarNotificacion !== 'undefined' ? mostrarNotificacion('Generando Excel de Importe Ejecutado...', 'info', 0) : null;
                try {
                    const payload = {
                        titulo: 'Importe Ejecutado',
                        pantalla: this.pantalla,
                        campo: 'ejecutado',
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        mesesSeleccionados: this.mesesSeleccionados
                    };

                    const res = await fetch(`${BASE_URL}api/presupuesto/exportar-mensual-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `importe_ejecutado_${this.anio}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }
                } catch (e) { console.error(e); }
                finally { if (notif && typeof notif.click === 'function') notif.click(); }
            },

            async exportarExcel() {
                if (this.departamentos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }
                
                const notif = mostrarNotificacion('Generando Excel de Presupuesto...', 'info', 0);
                try {
                    const payload = {
                        titulo: this.pantalla === 'solo_presupuesto' ? 'Presupuesto Asignado' : 'Presupuesto vs Ejecutado',
                        pantalla: this.pantalla,
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        hayExcedidos: this.hayExcedidos,
                        mesesSeleccionados: this.mesesSeleccionados // Enviamos nombres de meses para encabezados
                    };

                    const res = await fetch(`${BASE_URL}api/presupuesto/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `presupuesto_vs_ejecutado_${this.anio}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }
                } catch (e) { console.error(e); }
                finally { if (notif) notif.click(); }
            },

            async generarPresupuestoVsEjecutadoPdf() {
                if (this.departamentos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const rsNombre = (!this.verGlobal && this.idRazonSocial)
                    ? (this.razonesSociales.find(r => r.ID_RazonSocial === this.idRazonSocial)?.Nombre || '')
                    : 'Consolidado Global';

                const notif = typeof mostrarNotificacion !== 'undefined' ? mostrarNotificacion('Generando PDF de Presupuesto vs Ejecutado...', 'info', 0) : null;
                try {
                    const payload = {
                        titulo: 'Presupuesto vs Ejecutado',
                        pantalla: this.pantalla,
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        hayExcedidos: this.hayExcedidos,
                        mesesSeleccionados: this.mesesSeleccionados,
                        nombreEmpresa: rsNombre
                    };

                    const res = await fetch(`${BASE_URL}api/presupuesto/exportar-vs-ejecutado-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `presupuesto_vs_ejecutado_${this.anio}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) { console.error(e); }
                finally { if (notif && typeof notif.click === 'function') notif.click(); }
            },

            async exportarVencimientosExcel() {
                const filteredData = this.vencimientosFiltrados;
                if (filteredData.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = mostrarNotificacion('Generando Excel de Vencimientos...', 'info', 0);
                try {
                    let nombreEmpresa = 'Corporativo MBM';
                    if (this.filtrosRazonesVenc && this.filtrosRazonesVenc.length === 1) {
                        const idRS = parseInt(this.filtrosRazonesVenc[0]);
                        const rsObj = this.razonesSociales.find(r => parseInt(r.ID_RazonSocial) === idRS);
                        if (rsObj) nombreEmpresa = rsObj.Nombre;
                    }

                    const payload = {
                        reporteDetallado: this.reporteDetallado,
                        datos: filteredData,
                        nombreEmpresa: nombreEmpresa
                    };

                    const res = await fetch(`${BASE_URL}api/vencimientos/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `reporte_vencimientos_${this.reporteDetallado ? 'detallado' : 'agrupado'}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }
                } catch (e) { 
                    console.error("Error exportando excel:", e); 
                } finally { 
                    if (notif) notif.click(); 
                }
            },

            async exportarVencimientosPdf() {
                const filteredData = this.vencimientosFiltrados;
                if (!filteredData || filteredData.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = typeof mostrarNotificacion !== 'undefined'
                    ? mostrarNotificacion('Generando PDF de Vencimientos...', 'info', 0) : null;

                try {
                    let nombreEmpresa = 'Corporativo MBM';
                    if (this.filtrosRazonesVenc && this.filtrosRazonesVenc.length === 1) {
                        const idRS = parseInt(this.filtrosRazonesVenc[0]);
                        const rsObj = this.razonesSociales.find(r => parseInt(r.ID_RazonSocial) === idRS);
                        if (rsObj) nombreEmpresa = rsObj.Nombre;
                    }

                    const payload = {
                        reporteDetallado: this.reporteDetallado,
                        datos: filteredData,
                        nombreEmpresa: nombreEmpresa
                    };

                    const res = await fetch(`${BASE_URL}api/vencimientos/exportar-pdf`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `reporte_vencimientos_${this.reporteDetallado ? 'detallado' : 'agrupado'}.pdf`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    } else {
                        alert('No se pudo generar el PDF.');
                    }
                } catch (e) {
                    console.error('Error exportarVencimientosPdf:', e);
                    alert('Error al generar el PDF.');
                } finally {
                    if (notif && typeof notif.click === 'function') notif.click();
                }
            },

            async exportarBancosExcel() {
                if (this.departamentosBancos.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = mostrarNotificacion('Generando Excel de Bancos...', 'info', 0);
                try {
                    const payload = {
                        titulo: 'Reporte de Cuentas Bancarias',
                        datos: this.departamentosAgrupados
                    };

                    const res = await fetch(`${BASE_URL}api/bancos/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `reporte_bancos_${this.anio}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }
                } catch (e) { console.error(e); }
                finally { if (notif) notif.click(); }
            },

            async exportarReporteCompletoExcel() {
                if (this.departamentosCompleto.length === 0) {
                    alert("No hay datos para exportar.");
                    return;
                }

                const notif = mostrarNotificacion('Generando Reporte Consolidado...', 'info', 0);
                try {
                    const payload = {
                        titulo: 'Reporte Consolidado Maestro',
                        pantalla: this.pantalla,
                        mesAnio: this.anio + '-' + this.meses.join(','),
                        datos: this.departamentosAgrupados,
                        hayExcedidos: this.hayExcedidos,
                        mesesSeleccionados: this.mesesSeleccionados
                    };

                    const res = await fetch(`${BASE_URL}api/reporte/completo/exportar-datos`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                    });

                    if (res.ok) {
                        const blob = await res.blob();
                        const url = window.URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `reporte_consolidado_${this.anio}.xlsx`;
                        document.body.appendChild(a);
                        a.click();
                        a.remove();
                    }
                } catch (e) { console.error(e); }
                finally { if (notif) notif.click(); }
            },

            extraerGruposUnicos() {
                const map = new Map();
                const fuente = this.departamentosOriginales;

                fuente.forEach(uni => {
                    if (this.unidadesSeleccionadas.length > 0 && !this.unidadesSeleccionadas.includes(String(uni.ID_UnidadOperativa))) {
                        return;
                    }

                    const grupos = uni.grupos || uni.detalles;
                    if (grupos) {
                        grupos.forEach(g => {
                            const id = g.ID_GrupoPresupuestal || g.id_grupo || g.etiqueta;
                            const nombre = g.Nombre || g.etiqueta;
                            if (id && !map.has(id)) {
                                map.set(id, nombre);
                            }
                        });
                    }
                });
                this.gruposUnicos = Array.from(map, ([id, nombre]) => ({ id, nombre })).sort((a, b) => a.nombre.localeCompare(b.nombre));
            },

            actualizarOpcionesGrupo() {
                if (!this.choicesGrupo) return;
                
                // 1. Obtener los IDs de las partidas que actualmente son válidas para las áreas seleccionadas
                const idsValidos = this.gruposUnicos.map(g => String(g.id));
                
                // 2. Filtrar la selección actual: Solo conservar lo que siga existiendo en el nuevo universo de datos
                const seleccionActual = this.choicesGrupo.getValue(true).map(String);
                const seleccionLimpia = seleccionActual.filter(id => idsValidos.includes(id));

                // 3. Reconstruir las opciones de la librería Choices.js
                this.choicesGrupo.clearChoices();
                const nuevasOpciones = this.gruposUnicos.map(g => ({
                    value: String(g.id),
                    label: g.nombre,
                    selected: seleccionLimpia.includes(String(g.id))
                }));
                
                this.choicesGrupo.setChoices(nuevasOpciones, 'value', 'label', true);

                // 4. Sincronizar el estado interno de Alpine.js con la selección purgada
                this.gruposSeleccionados = seleccionLimpia;
            },

            initChoicesFiltros() {
                if (typeof Choices === 'undefined') return;

                if (this.choicesUnidad) { this.choicesUnidad.destroy(); this.choicesUnidad = null; }
                if (this.choicesGrupo) { this.choicesGrupo.destroy(); this.choicesGrupo = null; }

                const refUnidad = this.$refs.filtroUnidad;
                const refGrupo = this.$refs.filtroGrupo;

                if (refUnidad) {
                    this.choicesUnidad = new Choices(refUnidad, {
                        removeItemButton: true,
                        itemSelectText: '',
                        placeholderValue: 'Todas las Áreas',
                        searchPlaceholderValue: 'Buscar unidad...',
                        allowHTML: true
                    });

                    // PERSISTENCIA: Validar unidades seleccionadas previas contra los nuevos datos
                    const idsValidos = this.departamentosOriginales.map(u => String(u.ID_UnidadOperativa));
                    this.unidadesSeleccionadas = this.unidadesSeleccionadas.filter(id => idsValidos.includes(id));
                    
                    if (this.unidadesSeleccionadas.length > 0) {
                        this.choicesUnidad.setChoiceByValue(this.unidadesSeleccionadas);
                    }

                    refUnidad.onchange = () => {
                        this.unidadesSeleccionadas = this.choicesUnidad.getValue(true).map(String);
                        this.extraerGruposUnicos();
                        this.actualizarOpcionesGrupo();
                        this.aplicarFiltrosLocales();
                    };
                }

                if (refGrupo) {
                    this.choicesGrupo = new Choices(refGrupo, {
                        removeItemButton: true,
                        itemSelectText: '',
                        placeholderValue: 'Todas las Partidas',
                        searchPlaceholderValue: 'Buscar partida...',
                        allowHTML: true
                    });

                    // PERSISTENCIA: Validar partidas seleccionadas previas contra los nuevos grupos únicos
                    const idsPartidasValidas = this.gruposUnicos.map(g => String(g.id));
                    this.gruposSeleccionados = this.gruposSeleccionados.filter(id => idsPartidasValidas.includes(id));

                    if (this.gruposSeleccionados.length > 0) {
                        this.choicesGrupo.setChoiceByValue(this.gruposSeleccionados);
                    }

                    refGrupo.onchange = () => {
                        this.gruposSeleccionados = this.choicesGrupo.getValue(true).map(String);
                        this.aplicarFiltrosLocales();
                    };
                }

                // Disparar filtrado inicial para aplicar lo persistido a los nuevos datos
                this.aplicarFiltrosLocales();
            },

            aplicarFiltrosLocales() {
                let filtrados = [];
                this.departamentosOriginales.forEach(uni => {
                    if (this.unidadesSeleccionadas.length > 0 && !this.unidadesSeleccionadas.includes(String(uni.ID_UnidadOperativa))) {
                        return;
                    }

                    let uniClon = JSON.parse(JSON.stringify(uni));
                    const propGrupos = uniClon.grupos ? 'grupos' : (uniClon.detalles ? 'detalles' : null);

                    if (this.gruposSeleccionados.length > 0 && propGrupos) {
                        uniClon[propGrupos] = uniClon[propGrupos].filter(g => {
                            const id = g.ID_GrupoPresupuestal || g.id_grupo || g.etiqueta;
                            return this.gruposSeleccionados.includes(String(id));
                        });

                        // RECALCULAR TOTALES DE NIVEL 4 (Unidad Operativa)
                        // Después de filtrar partidas, debemos resetear y volver a sumar para que la cabecera sea correcta
                        const targetObj = uniClon.presupuesto || uniClon.totales || uniClon;
                        
                        // Resetear acumuladores principales
                        targetObj.asignado = 0;
                        targetObj.comprometido = 0;
                        targetObj.ejecutado = 0;
                        targetObj.gastado = 0;
                        if (uniClon.importesPorMes) uniClon.importesPorMes = {};

                        // Sumar solo lo que quedó tras el filtro
                        uniClon[propGrupos].forEach(g => {
                            targetObj.asignado += parseFloat(g.asignado || 0);
                            targetObj.comprometido += parseFloat(g.comprometido || 0);
                            targetObj.ejecutado += parseFloat(g.ejecutado || 0);
                            targetObj.gastado += parseFloat(g.gastado || 0);

                            // Recalcular desglose mensual si existe
                            if (g.importesPorMes && uniClon.importesPorMes) {
                                for (const mesId in g.importesPorMes) {
                                    uniClon.importesPorMes[mesId] = (uniClon.importesPorMes[mesId] || 0) + parseFloat(g.importesPorMes[mesId]);
                                }
                            }
                        });

                        // Recalcular derivados (Disponible y Porcentaje) para la coherencia visual del semáforo
                        const totalGasto = (parseFloat(targetObj.comprometido) || 0) + (parseFloat(targetObj.ejecutado) || 0);
                        targetObj.disponible = Math.max(0, targetObj.asignado - totalGasto);
                        targetObj.excedido = totalGasto > targetObj.asignado ? (totalGasto - targetObj.asignado) : 0;
                        targetObj.porcentaje = targetObj.asignado > 0 ? Math.round((totalGasto / targetObj.asignado) * 100 * 100) / 100 : 0;
                    }

                    if (!propGrupos || (uniClon[propGrupos] && uniClon[propGrupos].length > 0)) {
                        filtrados.push(uniClon);
                    }
                });

                if (this.pantalla === 'completo') {
                    this.departamentosCompleto = filtrados;
                } else if (this.pantalla === 'cuentas') {
                    this.departamentosBancos = filtrados;
                } else {
                    this.departamentos = filtrados;
                }
                
                this.recalcularTotales();
            },

            limpiarFiltros() {
                if (this.choicesUnidad) this.choicesUnidad.removeActiveItems();
                if (this.choicesGrupo) this.choicesGrupo.removeActiveItems();
                this.unidadesSeleccionadas = [];
                this.gruposSeleccionados = [];
                this.extraerGruposUnicos();
                this.actualizarOpcionesGrupo();
                this.aplicarFiltrosLocales();
            },

            recalcularTotales() {
                let asignado = 0, comprometido = 0, ejecutado = 0;
                const fuente = this.pantalla === 'completo' ? this.departamentosCompleto : 
                             (this.pantalla === 'cuentas' ? this.departamentosBancos : this.departamentos);

                fuente.forEach(d => {
                    if (this.pantalla === 'completo') {
                        asignado += parseFloat(d.presupuesto?.asignado || 0);
                        comprometido += parseFloat(d.presupuesto?.comprometido || 0);
                        ejecutado += parseFloat(d.presupuesto?.ejecutado || 0);
                    } else {
                        asignado += parseFloat(d.totales?.asignado || d.asignado || 0);
                        comprometido += parseFloat(d.totales?.comprometido || d.comprometido || 0);
                        ejecutado += parseFloat(d.totales?.ejecutado || d.ejecutado || 0);
                    }
                });
                const totalGasto = comprometido + ejecutado;
                this.totalesGenerales = {
                    asignado, comprometido, ejecutado,
                    disponible: asignado - totalGasto,
                    porcentaje: asignado > 0 ? Math.round((totalGasto / asignado) * 100 * 100) / 100 : 0
                };
            },

            getTotalesCero() {
                return { asignado: 0, comprometido: 0, ejecutado: 0, disponible: 0, porcentaje: 0 };
            },

            formatearMoneda(monto) {
                return new Intl.NumberFormat('es-MX', {
                    style: 'currency',
                    currency: 'MXN'
                }).format(monto || 0);
            },

            getClaseSemaforo(porcentaje) {
                if (porcentaje >= 100) return 'text-red-600 font-bold';
                if (porcentaje >= 80)  return 'text-orange-600 font-bold';
                return 'text-green-600 font-bold';
            }
        };
    });
}

if (window.Alpine) {
    registrarComponenteReportePresupuesto();
} else {
    document.addEventListener('alpine:init', () => {
        registrarComponenteReportePresupuesto();
    });
}
