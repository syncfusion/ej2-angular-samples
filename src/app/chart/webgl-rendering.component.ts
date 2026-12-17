import { Component, ViewEncapsulation, AfterViewInit, OnDestroy } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import {
    Chart, LineSeries, AreaSeries, ScatterSeries, Legend, Zoom, Boost, SeriesModel, ChartSeriesType, ILoadedEventArgs
} from '@syncfusion/ej2-charts';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { Browser, Internationalization } from '@syncfusion/ej2-base';
import { loadChartTheme } from './theme-color';
Chart.Inject(LineSeries, AreaSeries, ScatterSeries, Legend, Zoom, Boost);

/**
 * WebGL rendering: drivetrain vibration monitoring with up to 5 accelerometer channels of 5 million samples each.
 * The signals are simulated with a fixed seed, so every visit draws the same data.
 */
function run(): () => void {
    const SAMPLE_RATE: number = 10000;        // samples per second (10 kHz)
    const CHUNK: number = 250000;             // samples generated per task, to keep the page responsive
    const CHANNELS: { name: string, offset: number, shaftHz: number, meshHz: number, burstEvery: number }[] = [
        { name: 'Main bearing', offset: 0, shaftHz: 0.25, meshHz: 3.1, burstEvery: 0 },
        { name: 'Gearbox input', offset: 5, shaftHz: 0.25, meshHz: 7.9, burstEvery: 0 },
        { name: 'Gearbox output', offset: 10, shaftHz: 25, meshHz: 412, burstEvery: 37 },
        { name: 'Generator drive end', offset: 15, shaftHz: 25, meshHz: 50, burstEvery: 0 },
        { name: 'Generator fan end', offset: 20, shaftHz: 25, meshHz: 100, burstEvery: 0 }
    ];

    interface SignalSet { points: number; x: Float64Array; y: Float64Array[]; generatedMs: number; }

    /** Signals are cached for the browser session, so changing the series type or count does not regenerate them. */
    let cache: SignalSet = null;

    /**
     * Small, fast, seeded pseudo-random generator (mulberry32).
     */
    function random(seed: number): () => number {
        return (): number => {
            seed = (seed * 9301 + 49297) % 233280;
            return seed / 233280;
        };
    }

    /**
     * Fill one channel: offset + shaft and gear-mesh tones whose amplitude follows a slow wind-load cycle,
     * approximately normal noise, and (for the gearbox output) a decaying impact every few tens of seconds.
     */
    function fillChannel(y: Float64Array, start: number, end: number, index: number, rand: () => number): void {
        const c: { name: string, offset: number, shaftHz: number, meshHz: number, burstEvery: number } = CHANNELS[index];
        const twoPi: number = Math.PI * 2;
        for (let i: number = start; i < end; i++) {
            const t: number = i / SAMPLE_RATE;
            const load: number = 1 + 0.35 * Math.sin(twoPi * t / 90 + index) + 0.15 * Math.sin(twoPi * t / 23);
            const noise: number = (rand() + rand() + rand() - 1.5) * 0.5;
            let value: number = c.offset + load * (0.5 * Math.sin(twoPi * c.shaftHz * t) + 0.35 * Math.sin(twoPi * c.meshHz * t)) + noise;
            if (c.burstEvery) {
                const since: number = t % c.burstEvery;
                if (since < 0.5) { value += 2.4 * Math.exp(-since * 9) * Math.sin(twoPi * 180 * since); }
            }
            y[i] = value;
        }
    }


    const intl: Internationalization = new Internationalization();
    const container: HTMLElement = document.getElementById('container');
    const compact: boolean = Browser.isDevice || container.offsetWidth < 600;
    let chart: Chart;
    let pointsPerSeries: number = 1000000;
    let seriesType: ChartSeriesType = 'Scatter';
    let seriesCount: number = 5;
    let job: number = 0;               // increments to cancel an older generation run
    let renderStart: number = 0;
    let boosted: { [name: string]: boolean } = {};
    const setText = (id: string, text: string): void => {
        const el: HTMLElement = document.getElementById(id);
        if (el) { el.textContent = text; }
    };
    const alive = (): boolean => document.body.contains(container);
    const hasWebGL: boolean = ((): boolean => {
        try {
            const canvas: HTMLCanvasElement = document.createElement('canvas');
            return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
        } catch (e) { return false; }
    })();
    const formatCount = (n: number): string => intl.formatNumber(n, { format: 'n0' });

    /**
     * Generate (or extend) the cached signals in chunks; resolves with the cache once enough channels exist.
     */
    const ensureSignals = (points: number, channels: number, run: number): Promise<SignalSet> => {
        if (!cache || cache.points !== points) {
            cache = null; // release the previous arrays before allocating new ones
            const x: Float64Array = new Float64Array(points);
            for (let i: number = 0; i < points; i++) { x[i] = i / SAMPLE_RATE; }
            cache = { points: points, x: x, y: [], generatedMs: 0 };
        }
        const set: SignalSet = cache;
        return new Promise<SignalSet>((resolve: (s: SignalSet) => void) => {
            const started: number = performance.now();
            let channel: number = set.y.length;
            let offset: number = 0;
            let y: Float64Array = channel < channels ? new Float64Array(points) : null;
            let rand: () => number = random(1000 + channel);
            const step = (): void => {
                if (run !== job || !alive()) { return; }  // a newer request or a sample switch cancels this run
                if (channel >= channels) {
                    set.generatedMs += performance.now() - started;
                    resolve(set);
                    return;
                }
                const end: number = Math.min(points, offset + CHUNK);
                fillChannel(y, offset, end, channel, rand);
                offset = end;
                const done: number = (channel * points + offset) / (channels * points);
                setText('wgl-progress', 'Generating ' + formatCount(points * channels) + ' samples… ' + Math.round(done * 100) + '%');
                if (offset >= points) {
                    set.y.push(y);
                    channel++;
                    offset = 0;
                    y = channel < channels ? new Float64Array(points) : null;
                    rand = random(1000 + channel);
                }
                window.setTimeout(step, 0);
            };
            step();
        });
    };

    const updateKpis = (set: SignalSet): void => {
        setText('wgl-points', formatCount(pointsPerSeries * seriesCount));
        setText('wgl-points-note', seriesCount + ' × ' + formatCount(pointsPerSeries) + ' per series');
        setText('wgl-gen', intl.formatNumber(set.generatedMs, { format: 'n0' }) + ' ms');
        setText('wgl-duration', intl.formatNumber(pointsPerSeries / SAMPLE_RATE, { format: 'n0' }) + ' s of data at 10 kHz');
    };

    const render = (): void => {
        const run: number = ++job;
        if (cache && cache.points !== pointsPerSeries && chart && !chart.isDestroyed) {
            chart.destroy();  // release the old arrays before allocating a different size
            chart = null;
        }
        document.getElementById('wgl-shell').classList.add('wgl-busy');
        setText('wgl-time', '…');
        setText('wgl-renderer', hasWebGL ? 'Waiting for chart' : 'WebGL is not available in this browser');
        ensureSignals(pointsPerSeries, seriesCount, run).then((set: SignalSet) => {
            if (run !== job || !alive()) { return; }
            updateKpis(set);
            setText('wgl-progress', 'Rendering…');
            if (chart && !chart.isDestroyed) { chart.destroy(); }
            boosted = {};

            chart = new Chart({
                title: 'Drivetrain Vibration Analysis',
                subTitle: 'Acceleration per sensor, offset by 5 g for readability',
                titleStyle: { fontWeight: '600', size: compact ? '14px' : '16px' },
                subTitleStyle: { size: compact ? '11px' : '12px' },
                primaryXAxis: {
                    valueType: 'Double', title: 'Time (s)', labelFormat: '{value}s', edgeLabelPlacement: 'Shift',
                    minimum: 0, maximum: pointsPerSeries / SAMPLE_RATE, majorGridLines: { width: 0 }
                },
                primaryYAxis: {
                    title: 'Acceleration (g)', labelFormat: '{value}', minimum: -5, maximum: seriesCount * 5, interval: 5,
                    lineStyle: { width: 0 }, majorTickLines: { width: 0 }, majorGridLines: { dashArray: '3,3' }
                },
                chartArea: { border: { width: 0 } },
                // WebGL rendering: series above the threshold draw on the GPU from typed arrays.
                boostSettings: { enable: true, useGPUTranslation: true, seriesThreshold: 50, chunkSize: 3000 },
                series: set.y.slice(0, seriesCount).map((y: Float64Array, i: number): SeriesModel => ({
                    type: seriesType, name: CHANNELS[i].name, width: 1,
                    opacity: seriesType === 'Area' ? 0.55 : 1,
                    marker: { width: 2, height: 2 },
                    animation: { enable: false },
                    boostThreshold: 5000,
                    dataSource: { x: set.x, y: y },
                    xName: 'x', yName: 'y'
                })),
                legendSettings: { visible: false, position: 'Top' },
                zoomSettings: { enableSelectionZooming: true, enableMouseWheelZooming: true, enablePan: true, mode: 'X' },
                height: compact ? '420px' : '480px',
                load: (args: ILoadedEventArgs) => {
                    loadChartTheme(args);
                    renderStart = performance.now();
                },
                loaded: () => {
                    // Measure to the next frame so the GPU draw is included.
                    window.requestAnimationFrame(() => {
                        if (run !== job) { return; }
                        if (renderStart) {
                            setText('wgl-time', intl.formatNumber(performance.now() - renderStart, { format: 'n1' }) + ' ms');
                            renderStart = 0;
                        }
                        if (!Object.keys(boosted).length) {
                            setText('wgl-renderer', hasWebGL ? 'No boost state reported' : 'WebGL is not available in this browser');
                        }
                        setText('wgl-progress', '');
                        document.getElementById('wgl-shell').classList.remove('wgl-busy');
                    });
                },
                boostStateChanged: (args: { series: SeriesModel, isBoosted: boolean, reason: string }) => {
                    boosted[args.series.name] = args.isBoosted;
                    const names: string[] = Object.keys(boosted);
                    const onGpu: number = names.filter((n: string) => boosted[n]).length;
                    setText('wgl-renderer', onGpu === names.length
                        ? 'WebGL: ' + onGpu + ' of ' + seriesCount + ' series on the GPU'
                        : onGpu + ' of ' + seriesCount + ' series on the GPU (' + args.reason + ')');
                },
                boostFallback: (args: { reason: string, message: string }) => {
                    setText('wgl-renderer', 'Fallback: ' + args.message);
                }
            });
            chart.appendTo('#container');
        });
    };

    const pointsList: DropDownList = new DropDownList({
        index: 2, width: '100%',
        change: () => { pointsPerSeries = +pointsList.value; render(); }
    });
    pointsList.appendTo('#wgl-points-select');

    const typeList: DropDownList = new DropDownList({
        index: 0, width: '100%',
        change: () => { seriesType = typeList.value as ChartSeriesType; render(); }
    });
    typeList.appendTo('#wgl-type-select');

    const countList: DropDownList = new DropDownList({
        index: 3, width: '100%',
        change: () => { seriesCount = +countList.value; render(); }
    });
    countList.appendTo('#wgl-count-select');

    render();

    return (): void => {
        job++;  // cancels any generation run still scheduled
        [pointsList, typeList, countList].forEach((w: DropDownList) => { w.destroy(); });
        if (chart && !chart.isDestroyed) { chart.destroy(); }
        chart = null;
        cache = null;
        boosted = {};
    };
}

@Component({
    selector: 'control-content',
    templateUrl: 'webgl-rendering.html',
    styleUrls: ['webgl-rendering.style.css'],
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [SBActionDescriptionComponent, SBDescriptionComponent]
})
export class WebGLRenderingComponent implements AfterViewInit, OnDestroy {
    private dispose: () => void;

    ngAfterViewInit(): void {
        this.dispose = run();
    }

    ngOnDestroy(): void {
        if (this.dispose) { this.dispose(); this.dispose = null; }
    }
}
