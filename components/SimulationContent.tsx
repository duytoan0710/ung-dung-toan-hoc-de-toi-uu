
import React, { useState, useMemo } from 'react';

// --- ICONS ---
const CubeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
);

const CylinderIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 12c0 1.1-3.13 2-7 2s-7-.9-7-2m14 0c0-1.1-3.13-2-7-2s-7 .9-7 2m14 0v6c0 1.1-3.13 2-7 2s-7-.9-7-2v-6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 22c3.87 0 7-.9 7-2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2c3.87 0 7 .9 7 2" />
        <ellipse cx="12" cy="4" rx="7" ry="2" />
    </svg>
);

const FenceIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
         <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16M8 4v16M12 4v16M16 4v16" />
    </svg>
);

const MapIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10l6-3m0 0V7" />
    </svg>
);

const ShapesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <circle cx="17" cy="17" r="4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 14l3-3m0 0l3-3m-3 3h10" />
    </svg>
);

const EyeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const ArrowLeftIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
    </svg>
);

// --- SUB-COMPONENT: BOX OPTIMIZATION (Original Simulation) ---
const BoxOptimization: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [cutSize, setCutSize] = useState<number>(1);
    const SHEET_SIZE = 20;
    const MAX_CUT = SHEET_SIZE / 2;

    const { length, width, height, volume, maxVolume, optimalCut } = useMemo(() => {
        const l = SHEET_SIZE - 2 * cutSize;
        const w = SHEET_SIZE - 2 * cutSize;
        const h = cutSize;
        const vol = l * w * h;
        const optCut = 10 / 3;
        const maxVol = optCut * Math.pow(SHEET_SIZE - 2 * optCut, 2);
        return { length: l, width: w, height: h, volume: vol, maxVolume: maxVol, optimalCut: optCut };
    }, [cutSize]);

    const graphWidth = 400;
    const graphHeight = 200;
    const scaleX = graphWidth / MAX_CUT;
    const scaleY = graphHeight / (maxVolume * 1.1);

    let pathD = `M 0 ${graphHeight} `;
    for (let x = 0.1; x < MAX_CUT; x += 0.1) {
        const v = x * Math.pow(SHEET_SIZE - 2 * x, 2);
        const svgX = x * scaleX;
        const svgY = graphHeight - (v * scaleY);
        pathD += `L ${svgX} ${svgY} `;
    }

    const currentPointX = cutSize * scaleX;
    const currentPointY = graphHeight - (volume * scaleY);
    const optimalPointX = optimalCut * scaleX;
    const optimalPointY = graphHeight - (maxVolume * scaleY);

    const visualScale = 12;
    const sheetPx = SHEET_SIZE * visualScale;
    const cutPx = cutSize * visualScale;
    const boxW = width * visualScale;
    const boxD = length * visualScale * 0.5;
    const boxH = height * visualScale;
    const startX = (300 - boxW) / 2;
    const startY = 200 - boxH;

    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="mb-6 flex items-center text-gray-600 hover:text-indigo-600 font-semibold transition-colors">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Quay lại danh sách
            </button>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-indigo-900">Bài Toán Chiếc Hộp Tối Ưu</h2>
                <p className="text-gray-600">Cắt 4 góc của tấm bìa vuông 20cm để tạo hộp có thể tích lớn nhất.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-indigo-100">
                        <h3 className="text-xl font-bold text-indigo-700 mb-4">Điều Khiển</h3>
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="font-semibold text-gray-700">Vết cắt (x):</label>
                                <span className="font-mono font-bold text-indigo-600">{cutSize.toFixed(2)} cm</span>
                            </div>
                            <input type="range" min="0.1" max="9.9" step="0.1" value={cutSize} onChange={(e) => setCutSize(Number(e.target.value))} className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600" />
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Đáy:</span><span className="font-mono font-bold">{length.toFixed(1)} x {width.toFixed(1)} cm</span></div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Cao:</span><span className="font-mono font-bold">{height.toFixed(1)} cm</span></div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border-2 ${volume > maxVolume * 0.99 ? 'bg-green-50 border-green-400' : 'bg-indigo-50 border-indigo-200'}`}>
                                <span className="text-gray-800 font-bold">Thể Tích:</span>
                                <span className={`font-mono text-xl font-extrabold ${volume > maxVolume * 0.99 ? 'text-green-600' : 'text-indigo-700'}`}>{volume.toFixed(1)} cm³</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
                            <h4 className="text-sm font-bold text-gray-500 mb-2 uppercase">Mô hình 2D</h4>
                            <svg width={200} height={200} viewBox="0 0 300 300">
                                <rect x={(300-sheetPx)/2} y={(300-sheetPx)/2} width={sheetPx} height={sheetPx} fill="#e0e7ff" rx="4" />
                                <path d={`M ${(300-sheetPx)/2 + cutPx}, ${(300-sheetPx)/2} H ${(300-sheetPx)/2 + sheetPx - cutPx} V ${(300-sheetPx)/2 + cutPx} H ${(300-sheetPx)/2 + sheetPx} V ${(300-sheetPx)/2 + sheetPx - cutPx} H ${(300-sheetPx)/2 + sheetPx - cutPx} V ${(300-sheetPx)/2 + sheetPx} H ${(300-sheetPx)/2 + cutPx} V ${(300-sheetPx)/2 + sheetPx - cutPx} H ${(300-sheetPx)/2} V ${(300-sheetPx)/2 + cutPx} H ${(300-sheetPx)/2 + cutPx} Z`} fill="#6366f1" stroke="#4338ca" strokeWidth="2" />
                                <rect x={(300-sheetPx)/2 + cutPx} y={(300-sheetPx)/2 + cutPx} width={sheetPx - 2*cutPx} height={sheetPx - 2*cutPx} fill="none" stroke="white" strokeDasharray="4 4" strokeWidth="1.5" />
                            </svg>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
                            <h4 className="text-sm font-bold text-gray-500 mb-2 uppercase">Mô hình 3D</h4>
                            <div className="flex-1 flex items-center justify-center w-full">
                                <svg width="200" height="180" viewBox="0 0 300 250">
                                    <path d={`M ${startX + boxD} ${startY - boxD} h ${boxW} v ${boxH} h -${boxW} Z`} fill="#c7d2fe" />
                                    <path d={`M ${startX} ${startY} l ${boxD} -${boxD} v ${boxH} l -${boxD} ${boxD} Z`} fill="#a5b4fc" />
                                    <path d={`M ${startX} ${startY + boxH} l ${boxD} -${boxD} h ${boxW} l -${boxD} ${boxD} Z`} fill="#818cf8" />
                                    <path d={`M ${startX} ${startY} h ${boxW} v ${boxH} h -${boxW} Z`} fill="#6366f1" fillOpacity="0.8" stroke="#4f46e5" strokeWidth="1" />
                                    <path d={`M ${startX + boxW} ${startY} l ${boxD} -${boxD} v ${boxH} l -${boxD} ${boxD} Z`} fill="#4f46e5" stroke="#4338ca" strokeWidth="1" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-200">
                        <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider text-center">Đồ thị Hàm Thể Tích V(x)</h4>
                        <div className="w-full relative">
                            <svg width="100%" viewBox={`0 0 ${graphWidth + 50} ${graphHeight + 50}`}>
                                <line x1="40" y1={graphHeight} x2={graphWidth + 40} y2={graphHeight} stroke="#9CA3AF" strokeWidth="2" />
                                <line x1="40" y1={graphHeight} x2="40" y2="10" stroke="#9CA3AF" strokeWidth="2" />
                                <path d={pathD} transform="translate(40, 0)" fill="none" stroke="#6366f1" strokeWidth="3" />
                                <line x1={40 + optimalPointX} y1={graphHeight} x2={40 + optimalPointX} y2={optimalPointY} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                                <circle cx={40 + optimalPointX} cy={optimalPointY} r="5" fill="#10B981" />
                                <circle cx={40 + currentPointX} cy={currentPointY} r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- SUB-COMPONENT: CAN OPTIMIZATION (Simulation) ---
const CanOptimization: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [radius, setRadius] = useState<number>(2.5);
    const TARGET_VOLUME = 330; // 330ml

    // Calculations
    // V = pi * r^2 * h = 330 => h = 330 / (pi * r^2)
    // S = 2*pi*r^2 + 2*pi*r*h
    const { height, surfaceArea, minSurfaceArea, optimalRadius } = useMemo(() => {
        const h = TARGET_VOLUME / (Math.PI * radius * radius);
        const s = 2 * Math.PI * radius * radius + 2 * Math.PI * radius * h;
        
        // Optimal r = cbrt(V / 2pi) approx 3.74 for V=330
        const optR = Math.pow(TARGET_VOLUME / (2 * Math.PI), 1/3);
        const optH = TARGET_VOLUME / (Math.PI * optR * optR);
        const minS = 2 * Math.PI * optR * optR + 2 * Math.PI * optR * optH;

        return { height: h, surfaceArea: s, minSurfaceArea: minS, optimalRadius: optR };
    }, [radius]);

    // Graph Data
    const graphWidth = 400;
    const graphHeight = 200;
    const minR = 1.5;
    const maxR = 7.0;
    const scaleX = graphWidth / (maxR - minR);
    
    // S ranges roughly from 260 (opt) to 500+
    const maxGraphS = 600;
    const minGraphS = 200;
    const scaleY = graphHeight / (maxGraphS - minGraphS);

    let pathD = "";
    for (let r = minR; r <= maxR; r += 0.1) {
        const h_calc = TARGET_VOLUME / (Math.PI * r * r);
        const s_calc = 2 * Math.PI * r * r + 2 * Math.PI * r * h_calc;
        
        const svgX = (r - minR) * scaleX;
        // Clamp S for drawing safety
        let plotS = s_calc;
        if (plotS > maxGraphS) plotS = maxGraphS;
        
        const svgY = graphHeight - ((plotS - minGraphS) * scaleY);
        
        if (r === minR) pathD += `M ${svgX} ${svgY} `;
        else pathD += `L ${svgX} ${svgY} `;
    }

    const currentPointX = (radius - minR) * scaleX;
    const currentPointY = graphHeight - ((surfaceArea - minGraphS) * scaleY);
    const optimalPointX = (optimalRadius - minR) * scaleX;
    const optimalPointY = graphHeight - ((minSurfaceArea - minGraphS) * scaleY);

    // Visual Scaling for 3D Cylinder
    // Max height to display approx 200px
    // Max radius to display approx 80px
    const displayScaleH = 12; 
    const displayScaleR = 15;

    const cylR = radius * displayScaleR;
    const cylH = height * displayScaleH;
    
    // Center on 300x300 canvas
    const centerX = 150;
    const bottomY = 250;
    const topY = bottomY - cylH;


    return (
        <div className="animate-fade-in">
            <button onClick={onBack} className="mb-6 flex items-center text-gray-600 hover:text-teal-600 font-semibold transition-colors">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Quay lại danh sách
            </button>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-teal-900">Thiết Kế Lon Nước Ngọt Tối Ưu</h2>
                <p className="text-gray-600">Tìm kích thước lon 330ml để tốn ít vật liệu vỏ nhất (Diện tích toàn phần nhỏ nhất).</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-lg border border-teal-100">
                        <h3 className="text-xl font-bold text-teal-700 mb-4">Điều Khiển</h3>
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="font-semibold text-gray-700">Bán kính đáy (r):</label>
                                <span className="font-mono font-bold text-teal-600">{radius.toFixed(2)} cm</span>
                            </div>
                            <input type="range" min="1.5" max="7.0" step="0.1" value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-full h-2 bg-teal-200 rounded-lg appearance-none cursor-pointer accent-teal-600" />
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Chiều cao (h):</span><span className="font-mono font-bold">{height.toFixed(2)} cm</span></div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Thể tích (cố định):</span><span className="font-mono font-bold">330 ml</span></div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border-2 ${surfaceArea < minSurfaceArea * 1.01 ? 'bg-green-50 border-green-400' : 'bg-teal-50 border-teal-200'}`}>
                                <span className="text-gray-800 font-bold">Diện Tích Vỏ (S):</span>
                                <span className={`font-mono text-xl font-extrabold ${surfaceArea < minSurfaceArea * 1.01 ? 'text-green-600' : 'text-teal-700'}`}>{surfaceArea.toFixed(1)} cm²</span>
                            </div>
                        </div>
                         {Math.abs(radius - optimalRadius) < 0.1 && (
                            <div className="mt-4 p-2 bg-green-100 text-green-800 text-center text-sm font-bold rounded-lg animate-pulse">
                                Tối ưu! (h ≈ 2r)
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center justify-center h-[320px]">
                            <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase">Mô hình Lon 3D</h4>
                            <svg width={300} height={300} viewBox="0 0 300 300">
                                {/* Bottom Ellipse */}
                                <ellipse cx={centerX} cy={bottomY} rx={cylR} ry={cylR * 0.3} fill="#2dd4bf" stroke="#0d9488" strokeWidth="2" />
                                {/* Cylinder Body */}
                                <path d={`M ${centerX - cylR} ${bottomY} V ${topY} H ${centerX + cylR} V ${bottomY}`} fill="#5eead4" fillOpacity="0.6" />
                                {/* Side Lines */}
                                <line x1={centerX - cylR} y1={bottomY} x2={centerX - cylR} y2={topY} stroke="#0d9488" strokeWidth="2" />
                                <line x1={centerX + cylR} y1={bottomY} x2={centerX + cylR} y2={topY} stroke="#0d9488" strokeWidth="2" />
                                {/* Top Ellipse */}
                                <ellipse cx={centerX} cy={topY} rx={cylR} ry={cylR * 0.3} fill="#99f6e4" stroke="#0d9488" strokeWidth="2" />
                                
                                {/* Labels */}
                                <line x1={centerX} y1={topY} x2={centerX + cylR} y2={topY} stroke="#444" strokeDasharray="2 2" />
                                <text x={centerX + cylR/2} y={topY - 5} fontSize="12" textAnchor="middle">r</text>
                                
                                <line x1={centerX + cylR + 10} y1={topY} x2={centerX + cylR + 10} y2={bottomY} stroke="#444" />
                                <text x={centerX + cylR + 25} y={(topY + bottomY)/2} fontSize="12" dominantBaseline="middle">h</text>
                            </svg>
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col justify-center h-[320px]">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider text-center">Đồ thị Diện Tích S(r)</h4>
                             <div className="w-full relative px-4">
                                <svg width="100%" viewBox={`0 0 ${graphWidth + 50} ${graphHeight + 50}`}>
                                    <line x1="40" y1={graphHeight} x2={graphWidth + 40} y2={graphHeight} stroke="#9CA3AF" strokeWidth="2" />
                                    <line x1="40" y1={graphHeight} x2="40" y2="10" stroke="#9CA3AF" strokeWidth="2" />
                                    
                                    <text x={graphWidth + 30} y={graphHeight + 20} fontSize="12" fill="#6B7280">r</text>
                                    <text x="10" y="20" fontSize="12" fill="#6B7280">S</text>

                                    <path d={pathD} transform="translate(40, 0)" fill="none" stroke="#0d9488" strokeWidth="3" />
                                    
                                    <line x1={40 + optimalPointX} y1={graphHeight} x2={40 + optimalPointX} y2={optimalPointY} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                                    <circle cx={40 + optimalPointX} cy={optimalPointY} r="5" fill="#10B981" />
                                    
                                    <circle cx={40 + currentPointX} cy={currentPointY} r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                                </svg>
                                <p className="text-center text-xs text-gray-500 mt-2">Điểm cực tiểu xảy ra khi h = 2r (Lon hình trụ vuông)</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- SUB-COMPONENT: FENCE OPTIMIZATION (New Simulation) ---
const FenceOptimization: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [width, setWidth] = useState<number>(10);
    const FENCE_LENGTH = 100;
    const MAX_WIDTH = 50; // Width cannot exceed 50 (as 2x <= 100)

    const { length, area, maxArea, optimalWidth } = useMemo(() => {
        const w = width;
        const l = Math.max(0, FENCE_LENGTH - 2 * w); // Length cannot be negative
        const a = w * l;
        
        // Optimal: A(w) = w(100-2w) = 100w - 2w^2. A' = 100-4w=0 => w=25.
        const optW = 25;
        const maxA = optW * (FENCE_LENGTH - 2 * optW);

        return { length: l, area: a, maxArea: maxA, optimalWidth: optW };
    }, [width]);

    // Graph Data
    const graphWidth = 400;
    const graphHeight = 200;
    const scaleX = graphWidth / 50; // X axis up to 50
    const scaleY = graphHeight / 1300; // Y axis up to slightly more than 1250

    let pathD = "";
    for (let w = 0; w <= 50; w += 0.5) {
        const l_calc = FENCE_LENGTH - 2 * w;
        const a_calc = w * l_calc;
        
        const svgX = w * scaleX;
        const svgY = graphHeight - (a_calc * scaleY);
        
        if (w === 0) pathD += `M ${svgX} ${svgY} `;
        else pathD += `L ${svgX} ${svgY} `;
    }

    const currentPointX = width * scaleX;
    const currentPointY = graphHeight - (area * scaleY);
    const optimalPointX = optimalWidth * scaleX;
    const optimalPointY = graphHeight - (maxArea * scaleY);

    // Visualization Scaling
    // Max width 50, Max length 100.
    // Canvas 300x250. Fit 100 units in approx 280px.
    const scaleVis = 2.8;
    const visW = width * scaleVis; // Vertical on screen (width of field)
    const visL = length * scaleVis; // Horizontal on screen (length of field)
    
    // River at top
    const riverY = 40;
    const fieldCenterX = 150;

    return (
        <div className="animate-fade-in">
             <button onClick={onBack} className="mb-6 flex items-center text-gray-600 hover:text-amber-600 font-semibold transition-colors">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Quay lại danh sách
            </button>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-amber-900">Bài Toán Hàng Rào Tối Ưu</h2>
                <p className="text-gray-600">Với 100m hàng rào, hãy rào mảnh đất hình chữ nhật sát bờ sông sao cho diện tích lớn nhất.</p>
            </div>

             <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                     <div className="bg-white p-6 rounded-2xl shadow-lg border border-amber-100">
                        <h3 className="text-xl font-bold text-amber-700 mb-4">Điều Khiển</h3>
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="font-semibold text-gray-700">Chiều rộng (x):</label>
                                <span className="font-mono font-bold text-amber-600">{width.toFixed(1)} m</span>
                            </div>
                            <input type="range" min="0" max="49.9" step="0.1" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600" />
                        </div>
                         <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Chiều dài (100 - 2x):</span><span className="font-mono font-bold">{length.toFixed(1)} m</span></div>
                             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Tổng rào:</span><span className="font-mono font-bold">100 m</span></div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border-2 ${area > maxArea * 0.99 ? 'bg-green-50 border-green-400' : 'bg-amber-50 border-amber-200'}`}>
                                <span className="text-gray-800 font-bold">Diện Tích:</span>
                                <span className={`font-mono text-xl font-extrabold ${area > maxArea * 0.99 ? 'text-green-600' : 'text-amber-700'}`}>{area.toFixed(1)} m²</span>
                            </div>
                        </div>
                        {Math.abs(width - optimalWidth) < 0.5 && (
                            <div className="mt-4 p-2 bg-green-100 text-green-800 text-center text-sm font-bold rounded-lg animate-pulse">
                                Tối ưu! (x = 25, y = 50)
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                     <div className="grid md:grid-cols-2 gap-6">
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase">Mô phỏng Mảnh Đất</h4>
                             <svg width={300} height={250} viewBox="0 0 300 250">
                                 {/* River */}
                                 <path d="M 0 20 Q 30 40 60 20 T 120 20 T 180 20 T 240 20 T 300 20 V 0 H 0 Z" fill="#60a5fa" opacity="0.6" />
                                 <text x="10" y="15" fill="#1e3a8a" fontSize="12" fontStyle="italic">Sông (Không cần rào)</text>
                                 
                                 {/* Ground */}
                                 <rect x="0" y="40" width="300" height="210" fill="#ecfccb" />

                                 {/* Fence */}
                                 <g transform={`translate(${fieldCenterX}, ${riverY})`}>
                                     {/* Left Side (Width x) */}
                                     <line x1={-visL/2} y1="0" x2={-visL/2} y2={visW} stroke="#92400e" strokeWidth="4" />
                                     {/* Bottom Side (Length y) */}
                                     <line x1={-visL/2} y1={visW} x2={visL/2} y2={visW} stroke="#92400e" strokeWidth="4" />
                                     {/* Right Side (Width x) */}
                                     <line x1={visL/2} y1={visW} x2={visL/2} y2="0" stroke="#92400e" strokeWidth="4" />
                                     
                                     {/* Area Fill */}
                                     <rect x={-visL/2} y="0" width={visL} height={visW} fill="#22c55e" opacity="0.3" />
                                     
                                     {/* Labels */}
                                     {width > 2 && <text x={-visL/2 - 15} y={visW/2} fontSize="12" fill="#92400e">x</text>}
                                     {length > 5 && <text x="0" y={visW + 15} fontSize="12" textAnchor="middle" fill="#92400e">y = 100 - 2x</text>}
                                 </g>
                             </svg>
                         </div>
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col justify-center">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider text-center">Đồ thị Diện Tích A(x)</h4>
                              <div className="w-full relative px-4">
                                <svg width="100%" viewBox={`0 0 ${graphWidth + 50} ${graphHeight + 50}`}>
                                    <line x1="40" y1={graphHeight} x2={graphWidth + 40} y2={graphHeight} stroke="#9CA3AF" strokeWidth="2" />
                                    <line x1="40" y1={graphHeight} x2="40" y2="10" stroke="#9CA3AF" strokeWidth="2" />
                                    
                                    <text x={graphWidth + 30} y={graphHeight + 20} fontSize="12" fill="#6B7280">x</text>
                                    <text x="10" y="20" fontSize="12" fill="#6B7280">Area</text>

                                    <path d={pathD} transform="translate(40, 0)" fill="none" stroke="#d97706" strokeWidth="3" />
                                    
                                    <line x1={40 + optimalPointX} y1={graphHeight} x2={40 + optimalPointX} y2={optimalPointY} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                                    <circle cx={40 + optimalPointX} cy={optimalPointY} r="5" fill="#10B981" />
                                    
                                    <circle cx={40 + currentPointX} cy={currentPointY} r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                                </svg>
                             </div>
                         </div>
                     </div>
                </div>
             </div>
        </div>
    );
}

// --- SUB-COMPONENT: PATH OPTIMIZATION (New Simulation) ---
const PathOptimization: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [entryX, setEntryX] = useState<number>(50);
    // Constants
    const A_DIST = 60; // Distance from A to shore
    const B_DIST = 100; // Distance from B to shore
    const TOTAL_L = 300; // Horizontal distance
    const V_RUN = 5; // Speed on land
    const V_SWIM = 2; // Speed in water

    const { time, minTime, optimalX } = useMemo(() => {
        const t = Math.sqrt(A_DIST**2 + entryX**2) / V_RUN + Math.sqrt(B_DIST**2 + (TOTAL_L - entryX)**2) / V_SWIM;
        
        // Numerical search for optimal
        let minT = Infinity;
        let optX = 0;
        for(let x=0; x<=TOTAL_L; x+=0.5) {
             const tempT = Math.sqrt(A_DIST**2 + x**2) / V_RUN + Math.sqrt(B_DIST**2 + (TOTAL_L - x)**2) / V_SWIM;
             if(tempT < minT) {
                 minT = tempT;
                 optX = x;
             }
        }

        return { time: t, minTime: minT, optimalX: optX };
    }, [entryX]);

    // Graph Data
    const graphWidth = 400;
    const graphHeight = 200;
    const minGraphT = 50; // Approximate min
    const maxGraphT = 130; // Approximate max
    const scaleX = graphWidth / TOTAL_L;
    const scaleY = graphHeight / (maxGraphT - minGraphT);

    let pathD = "";
    for (let x = 0; x <= TOTAL_L; x += 5) {
        const val = Math.sqrt(A_DIST**2 + x**2) / V_RUN + Math.sqrt(B_DIST**2 + (TOTAL_L - x)**2) / V_SWIM;
        const svgX = x * scaleX;
        let svgY = graphHeight - (val - minGraphT) * scaleY;
        // Clamp
        if (svgY < 0) svgY = 0;
        if (svgY > graphHeight) svgY = graphHeight;
        
        if (x === 0) pathD += `M ${svgX} ${svgY} `;
        else pathD += `L ${svgX} ${svgY} `;
    }
    
    const currentPointX = entryX * scaleX;
    const currentPointY = graphHeight - (time - minGraphT) * scaleY;
    const optimalPointX = optimalX * scaleX;
    const optimalPointY = graphHeight - (minTime - minGraphT) * scaleY;

    // Visual Scaling for Map
    const visWidth = 300;
    const visHeight = 250;
    const shoreY = 80;
    const drawScale = (visWidth - 20) / TOTAL_L;

    const Ax = 10;
    const Ay = shoreY - A_DIST * 0.5; 
    const Bx = 10 + TOTAL_L * drawScale;
    const By = shoreY + B_DIST * 0.8; // Stretch water distance for visual
    const Px = 10 + entryX * drawScale;
    const Py = shoreY;

    return (
        <div className="animate-fade-in">
             <button onClick={onBack} className="mb-6 flex items-center text-gray-600 hover:text-rose-600 font-semibold transition-colors">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Quay lại danh sách
            </button>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-rose-900">Bài Toán Đường Đi Tối Ưu</h2>
                <p className="text-gray-600">Bạn là cứu hộ. Hãy tìm điểm xuống nước để đến chỗ người gặp nạn nhanh nhất.</p>
            </div>

             <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                     <div className="bg-white p-6 rounded-2xl shadow-lg border border-rose-100">
                        <h3 className="text-xl font-bold text-rose-700 mb-4">Điều Khiển</h3>
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="font-semibold text-gray-700">Điểm xuống nước (x):</label>
                                <span className="font-mono font-bold text-rose-600">{entryX.toFixed(1)} m</span>
                            </div>
                            <input type="range" min="0" max={TOTAL_L} step="1" value={entryX} onChange={(e) => setEntryX(Number(e.target.value))} className="w-full h-2 bg-rose-200 rounded-lg appearance-none cursor-pointer accent-rose-600" />
                        </div>
                         <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Quãng đường chạy:</span><span className="font-mono font-bold">{Math.sqrt(A_DIST**2 + entryX**2).toFixed(1)} m</span></div>
                             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Quãng đường bơi:</span><span className="font-mono font-bold">{Math.sqrt(B_DIST**2 + (TOTAL_L - entryX)**2).toFixed(1)} m</span></div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border-2 ${time < minTime * 1.005 ? 'bg-green-50 border-green-400' : 'bg-rose-50 border-rose-200'}`}>
                                <span className="text-gray-800 font-bold">Tổng Thời Gian:</span>
                                <span className={`font-mono text-xl font-extrabold ${time < minTime * 1.005 ? 'text-green-600' : 'text-rose-700'}`}>{time.toFixed(2)} s</span>
                            </div>
                        </div>
                        {Math.abs(entryX - optimalX) < 2 && (
                            <div className="mt-4 p-2 bg-green-100 text-green-800 text-center text-sm font-bold rounded-lg animate-pulse">
                                Tối ưu! (Tuân theo ĐL Khúc Xạ)
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                     <div className="grid md:grid-cols-2 gap-6">
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase">Mô phỏng Đường Đi</h4>
                             <svg width={300} height={250} viewBox="0 0 300 250">
                                 {/* Land */}
                                 <rect x="0" y="0" width="300" height={shoreY} fill="#fde047" opacity="0.3" />
                                 <text x="10" y="20" fill="#b45309" fontSize="12" fontWeight="bold">Bãi Cát (V chạy = 5 m/s)</text>

                                 {/* Water */}
                                 <rect x="0" y={shoreY} width="300" height={250-shoreY} fill="#60a5fa" opacity="0.4" />
                                 <text x="10" y="230" fill="#1e3a8a" fontSize="12" fontWeight="bold">Biển (V bơi = 2 m/s)</text>

                                 {/* Shore Line */}
                                 <line x1="0" y1={shoreY} x2="300" y2={shoreY} stroke="#0284c7" strokeWidth="2" strokeDasharray="5 5" />

                                 {/* Path */}
                                 <line x1={Ax} y1={Ay} x2={Px} y2={Py} stroke="#e11d48" strokeWidth="3" />
                                 <line x1={Px} y1={Py} x2={Bx} y2={By} stroke="#e11d48" strokeWidth="3" strokeDasharray="2 2" />

                                 {/* Points */}
                                 <circle cx={Ax} cy={Ay} r="6" fill="#b91c1c" />
                                 <text x={Ax+10} y={Ay+5} fontSize="12" fontWeight="bold">A (Cứu hộ)</text>

                                 <circle cx={Bx} cy={By} r="6" fill="#b91c1c" />
                                 <text x={Bx-10} y={By-15} fontSize="12" fontWeight="bold">B (Nạn nhân)</text>

                                 <circle cx={Px} cy={Py} r="4" fill="#be123c" />
                                 <text x={Px} y={Py+15} fontSize="10" textAnchor="middle">P(x)</text>
                             </svg>
                         </div>
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col justify-center">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider text-center">Đồ thị Thời Gian T(x)</h4>
                              <div className="w-full relative px-4">
                                <svg width="100%" viewBox={`0 0 ${graphWidth + 50} ${graphHeight + 50}`}>
                                    <line x1="40" y1={graphHeight} x2={graphWidth + 40} y2={graphHeight} stroke="#9CA3AF" strokeWidth="2" />
                                    <line x1="40" y1={graphHeight} x2="40" y2="10" stroke="#9CA3AF" strokeWidth="2" />
                                    
                                    <text x={graphWidth + 30} y={graphHeight + 20} fontSize="12" fill="#6B7280">x</text>
                                    <text x="10" y="20" fontSize="12" fill="#6B7280">Time</text>

                                    <path d={pathD} transform="translate(40, 0)" fill="none" stroke="#e11d48" strokeWidth="3" />
                                    
                                    <line x1={40 + optimalPointX} y1={graphHeight} x2={40 + optimalPointX} y2={optimalPointY} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                                    <circle cx={40 + optimalPointX} cy={optimalPointY} r="5" fill="#10B981" />
                                    
                                    <circle cx={40 + currentPointX} cy={currentPointY} r="8" fill="#f43f5e" stroke="white" strokeWidth="2" />
                                </svg>
                             </div>
                         </div>
                     </div>
                </div>
             </div>
        </div>
    );
}

// --- SUB-COMPONENT: WIRE OPTIMIZATION (New Simulation) ---
const WireOptimization: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [cutPoint, setCutPoint] = useState<number>(50);
    const WIRE_LENGTH = 100;

    // Calculations
    // x is length for square, 100-x is length for circle
    // Square: side = x/4, Area = (x/4)^2
    // Circle: circum = 100-x, r = (100-x)/2pi, Area = pi*r^2
    const { squareArea, circleArea, totalArea, minArea, maxArea, minX, maxX } = useMemo(() => {
        const x = cutPoint;
        const sqA = (x/4)**2;
        const r = (WIRE_LENGTH - x) / (2 * Math.PI);
        const ciA = Math.PI * r**2;
        const total = sqA + ciA;

        // Min occurs at x = 100 * pi / (pi + 4) approx 43.99 (if x is circle part)
        // Here x is square part.
        // A(x) = x^2/16 + (100-x)^2/4pi.
        // A'(x) = x/8 - (100-x)/2pi = 0 => pi*x - 4(100-x) = 0 => x(pi+4) = 400 => x = 400/(pi+4) approx 56.01
        const optX_Min = 400 / (Math.PI + 4);
        
        // Max is at endpoints. A(0) (all circle) vs A(100) (all square).
        // A(0) = 100^2/4pi approx 795. A(100) = 100^2/16 = 625. Max is x=0.
        const optX_Max = 0;
        
        // Calculate values for min/max to scale graph
        const minA_val = (optX_Min/4)**2 + Math.PI * ((WIRE_LENGTH - optX_Min)/(2*Math.PI))**2;
        const maxA_val = (0/4)**2 + Math.PI * ((WIRE_LENGTH - 0)/(2*Math.PI))**2;

        return { 
            squareArea: sqA, 
            circleArea: ciA, 
            totalArea: total, 
            minArea: minA_val, 
            maxArea: maxA_val, 
            minX: optX_Min, 
            maxX: optX_Max 
        };
    }, [cutPoint]);

    // Graph Data
    const graphWidth = 400;
    const graphHeight = 200;
    const scaleX = graphWidth / WIRE_LENGTH;
    const scaleY = graphHeight / (maxArea * 1.1);

    let pathD = "";
    for (let x = 0; x <= WIRE_LENGTH; x += 1) {
        const sA = (x/4)**2;
        const cA = Math.PI * ((WIRE_LENGTH - x)/(2*Math.PI))**2;
        const tA = sA + cA;
        
        const svgX = x * scaleX;
        const svgY = graphHeight - (tA * scaleY);
        
        if (x === 0) pathD += `M ${svgX} ${svgY} `;
        else pathD += `L ${svgX} ${svgY} `;
    }
    
    const currentPointX = cutPoint * scaleX;
    const currentPointY = graphHeight - (totalArea * scaleY);
    const minPointX = minX * scaleX;
    const minPointY = graphHeight - (minArea * scaleY);

    return (
        <div className="animate-fade-in">
             <button onClick={onBack} className="mb-6 flex items-center text-gray-600 hover:text-purple-600 font-semibold transition-colors">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Quay lại danh sách
            </button>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-purple-900">Bài Toán Cắt Dây</h2>
                <p className="text-gray-600">Cắt sợi dây 100cm thành 2 phần: làm hình vuông và hình tròn. Tìm cách cắt để tổng diện tích nhỏ nhất/lớn nhất.</p>
            </div>

             <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                     <div className="bg-white p-6 rounded-2xl shadow-lg border border-purple-100">
                        <h3 className="text-xl font-bold text-purple-700 mb-4">Điều Khiển</h3>
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="font-semibold text-gray-700">Điểm cắt (x):</label>
                                <span className="font-mono font-bold text-purple-600">{cutPoint.toFixed(1)} cm</span>
                            </div>
                            <input type="range" min="0" max="100" step="0.5" value={cutPoint} onChange={(e) => setCutPoint(Number(e.target.value))} className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer accent-purple-600" />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>0 (Tất cả Tròn)</span>
                                <span>100 (Tất cả Vuông)</span>
                            </div>
                        </div>
                         <div className="space-y-3">
                             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                 <span className="text-gray-600 text-sm">Phần Vuông (x):</span>
                                 <span className="font-mono font-bold text-blue-600">{cutPoint.toFixed(1)} cm</span>
                             </div>
                             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                 <span className="text-gray-600 text-sm">Phần Tròn (100-x):</span>
                                 <span className="font-mono font-bold text-orange-500">{(100 - cutPoint).toFixed(1)} cm</span>
                             </div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border-2 ${totalArea < minArea * 1.01 ? 'bg-green-50 border-green-400' : 'bg-purple-50 border-purple-200'}`}>
                                <span className="text-gray-800 font-bold">Tổng Diện Tích:</span>
                                <span className={`font-mono text-xl font-extrabold ${totalArea < minArea * 1.01 ? 'text-green-600' : 'text-purple-700'}`}>{totalArea.toFixed(1)} cm²</span>
                            </div>
                        </div>
                        {Math.abs(cutPoint - minX) < 1 && (
                            <div className="mt-4 p-2 bg-green-100 text-green-800 text-center text-sm font-bold rounded-lg animate-pulse">
                                Diện tích NHỎ NHẤT!
                            </div>
                        )}
                        {Math.abs(cutPoint - maxX) < 1 && (
                             <div className="mt-4 p-2 bg-red-100 text-red-800 text-center text-sm font-bold rounded-lg animate-pulse">
                                Diện tích LỚN NHẤT!
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                     <div className="grid md:grid-cols-2 gap-6">
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center h-[300px] justify-center">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase">Trực quan hóa</h4>
                             
                             <div className="flex items-end justify-center space-x-8 w-full">
                                 {/* Square */}
                                 <div className="flex flex-col items-center">
                                     <div 
                                        style={{ 
                                            width: `${cutPoint/4 * 3}px`, 
                                            height: `${cutPoint/4 * 3}px`,
                                            border: '3px solid #2563eb',
                                            backgroundColor: 'rgba(37, 99, 235, 0.2)'
                                        }}
                                        className="transition-all duration-100"
                                     />
                                     <span className="text-xs mt-2 font-semibold text-blue-600">Vuông (A = {squareArea.toFixed(0)})</span>
                                 </div>

                                 {/* Circle */}
                                 <div className="flex flex-col items-center">
                                     <div 
                                        style={{ 
                                            width: `${(100-cutPoint)/Math.PI * 3}px`, 
                                            height: `${(100-cutPoint)/Math.PI * 3}px`,
                                            borderRadius: '50%',
                                            border: '3px solid #f97316',
                                            backgroundColor: 'rgba(249, 115, 22, 0.2)'
                                        }}
                                        className="transition-all duration-100"
                                     />
                                     <span className="text-xs mt-2 font-semibold text-orange-600">Tròn (A = {circleArea.toFixed(0)})</span>
                                 </div>
                             </div>
                         </div>
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col justify-center h-[300px]">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider text-center">Đồ thị Diện Tích A(x)</h4>
                              <div className="w-full relative px-4">
                                <svg width="100%" viewBox={`0 0 ${graphWidth + 50} ${graphHeight + 50}`}>
                                    <line x1="40" y1={graphHeight} x2={graphWidth + 40} y2={graphHeight} stroke="#9CA3AF" strokeWidth="2" />
                                    <line x1="40" y1={graphHeight} x2="40" y2="10" stroke="#9CA3AF" strokeWidth="2" />
                                    
                                    <text x={graphWidth + 30} y={graphHeight + 20} fontSize="12" fill="#6B7280">x</text>
                                    <text x="10" y="20" fontSize="12" fill="#6B7280">Area</text>

                                    <path d={pathD} transform="translate(40, 0)" fill="none" stroke="#9333ea" strokeWidth="3" />
                                    
                                    <line x1={40 + minPointX} y1={graphHeight} x2={40 + minPointX} y2={minPointY} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                                    <circle cx={40 + minPointX} cy={minPointY} r="5" fill="#10B981" />
                                    <text x={40 + minPointX} y={minPointY - 10} fontSize="10" fill="#10B981" textAnchor="middle">Min</text>
                                    
                                    <circle cx={40 + currentPointX} cy={currentPointY} r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                                </svg>
                                <p className="text-center text-xs text-gray-500 mt-2">Min xảy ra ở giữa, Max xảy ra ở biên!</p>
                             </div>
                         </div>
                     </div>
                </div>
             </div>
        </div>
    );
}

// --- SUB-COMPONENT: VIEWING ANGLE OPTIMIZATION (New Simulation) ---
const ViewingAngleOptimization: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [distance, setDistance] = useState<number>(2);
    // Constants
    const H_BOTTOM = 1.5; // Painting bottom is 1.5m above eye level
    const H_TOP = 4.5;    // Painting top is 4.5m above eye level
    // Painting height = 3m

    // Calculations
    // Angle theta = arctan(H_TOP/x) - arctan(H_BOTTOM/x)
    // Optimal x = sqrt(H_TOP * H_BOTTOM) = sqrt(1.5 * 4.5) = sqrt(6.75) approx 2.6
    const { angleDeg, maxAngleDeg, optimalDist } = useMemo(() => {
        const x = distance;
        const thetaRad = Math.atan(H_TOP/x) - Math.atan(H_BOTTOM/x);
        const thetaDeg = thetaRad * (180/Math.PI);

        const optX = Math.sqrt(H_TOP * H_BOTTOM);
        const maxThetaRad = Math.atan(H_TOP/optX) - Math.atan(H_BOTTOM/optX);
        const maxThetaDeg = maxThetaRad * (180/Math.PI);

        return { angleDeg: thetaDeg, maxAngleDeg: maxThetaDeg, optimalDist: optX };
    }, [distance]);

    // Graph Data
    const graphWidth = 400;
    const graphHeight = 200;
    const maxX = 10;
    const scaleX = graphWidth / maxX;
    const scaleY = graphHeight / (maxAngleDeg * 1.2);

    let pathD = "";
    for (let x = 0.1; x <= maxX; x += 0.1) {
        const valRad = Math.atan(H_TOP/x) - Math.atan(H_BOTTOM/x);
        const valDeg = valRad * (180/Math.PI);
        
        const svgX = x * scaleX;
        const svgY = graphHeight - (valDeg * scaleY);
        
        if (x === 0.1) pathD += `M ${svgX} ${svgY} `;
        else pathD += `L ${svgX} ${svgY} `;
    }

    const currentPointX = distance * scaleX;
    const currentPointY = graphHeight - (angleDeg * scaleY);
    const optimalPointX = optimalDist * scaleX;
    const optimalPointY = graphHeight - (maxAngleDeg * scaleY);

    // Visual Scaling
    // Height up to 5m. Distance up to 10m.
    const visScale = 25; 
    const wallX = 50;
    const eyeY = 250; // Baseline
    
    // Painting coords
    const pBotY = eyeY - H_BOTTOM * visScale;
    const pTopY = eyeY - H_TOP * visScale;
    
    // Person coords
    const personX = wallX + distance * visScale;
    const personY = eyeY;

    return (
         <div className="animate-fade-in">
             <button onClick={onBack} className="mb-6 flex items-center text-gray-600 hover:text-cyan-600 font-semibold transition-colors">
                <ArrowLeftIcon className="w-5 h-5 mr-2" /> Quay lại danh sách
            </button>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-cyan-900">Bài Toán Góc Nhìn Tối Ưu</h2>
                <p className="text-gray-600">Tìm khoảng cách đứng để góc nhìn bao trùm bức tranh là lớn nhất.</p>
            </div>

             <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                     <div className="bg-white p-6 rounded-2xl shadow-lg border border-cyan-100">
                        <h3 className="text-xl font-bold text-cyan-700 mb-4">Điều Khiển</h3>
                        <div className="mb-6">
                            <div className="flex justify-between mb-2">
                                <label className="font-semibold text-gray-700">Khoảng cách (x):</label>
                                <span className="font-mono font-bold text-cyan-600">{distance.toFixed(2)} m</span>
                            </div>
                            <input type="range" min="0.5" max="10" step="0.1" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-full h-2 bg-cyan-200 rounded-lg appearance-none cursor-pointer accent-cyan-600" />
                        </div>
                         <div className="space-y-3">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Chiều cao tranh:</span><span className="font-mono font-bold">3 m</span></div>
                             <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"><span className="text-gray-600 text-sm">Độ cao treo (đáy):</span><span className="font-mono font-bold">1.5 m</span></div>
                            <div className={`flex justify-between items-center p-4 rounded-xl border-2 ${angleDeg > maxAngleDeg * 0.99 ? 'bg-green-50 border-green-400' : 'bg-cyan-50 border-cyan-200'}`}>
                                <span className="text-gray-800 font-bold">Góc Nhìn (θ):</span>
                                <span className={`font-mono text-xl font-extrabold ${angleDeg > maxAngleDeg * 0.99 ? 'text-green-600' : 'text-cyan-700'}`}>{angleDeg.toFixed(1)}°</span>
                            </div>
                        </div>
                        {Math.abs(distance - optimalDist) < 0.1 && (
                            <div className="mt-4 p-2 bg-green-100 text-green-800 text-center text-sm font-bold rounded-lg animate-pulse">
                                Tối ưu! (x = √ab)
                            </div>
                        )}
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                     <div className="grid md:grid-cols-2 gap-6">
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col items-center h-[300px]">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase">Mô phỏng Góc Nhìn</h4>
                             <svg width={350} height={300} viewBox="0 0 350 300">
                                 {/* Wall */}
                                 <line x1={wallX} y1="0" x2={wallX} y2="300" stroke="#64748b" strokeWidth="4" />
                                 
                                 {/* Floor */}
                                 <line x1={0} y1={eyeY} x2={350} y2={eyeY} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />

                                 {/* Painting */}
                                 <line x1={wallX} y1={pBotY} x2={wallX} y2={pTopY} stroke="#0891b2" strokeWidth="6" />
                                 <text x={wallX - 35} y={(pBotY + pTopY)/2} fontSize="10" fill="#0891b2" transform={`rotate(-90, ${wallX-25}, ${(pBotY + pTopY)/2})`}>Tranh</text>

                                 {/* Person/Eye */}
                                 <circle cx={personX} cy={personY} r="5" fill="#334155" />
                                 <text x={personX-10} y={personY+15} fontSize="10">Mắt</text>

                                 {/* Sight Lines */}
                                 <line x1={personX} y1={personY} x2={wallX} y2={pBotY} stroke="#facc15" strokeWidth="2" strokeDasharray="2 2" />
                                 <line x1={personX} y1={personY} x2={wallX} y2={pTopY} stroke="#facc15" strokeWidth="2" strokeDasharray="2 2" />

                                 {/* Distance Label */}
                                 <line x1={wallX} y1={eyeY + 20} x2={personX} y2={eyeY + 20} stroke="#334155" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
                                 <text x={(wallX + personX)/2} y={eyeY + 35} fontSize="12" textAnchor="middle">x = {distance.toFixed(1)}</text>
                             </svg>
                         </div>
                         <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200 flex flex-col justify-center h-[300px]">
                             <h4 className="text-sm font-bold text-gray-500 mb-4 uppercase tracking-wider text-center">Đồ thị Góc Nhìn θ(x)</h4>
                              <div className="w-full relative px-4">
                                <svg width="100%" viewBox={`0 0 ${graphWidth + 50} ${graphHeight + 50}`}>
                                    <line x1="40" y1={graphHeight} x2={graphWidth + 40} y2={graphHeight} stroke="#9CA3AF" strokeWidth="2" />
                                    <line x1="40" y1={graphHeight} x2="40" y2="10" stroke="#9CA3AF" strokeWidth="2" />
                                    
                                    <text x={graphWidth + 30} y={graphHeight + 20} fontSize="12" fill="#6B7280">x</text>
                                    <text x="10" y="20" fontSize="12" fill="#6B7280">θ</text>

                                    <path d={pathD} transform="translate(40, 0)" fill="none" stroke="#0891b2" strokeWidth="3" />
                                    
                                    <line x1={40 + optimalPointX} y1={graphHeight} x2={40 + optimalPointX} y2={optimalPointY} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                                    <circle cx={40 + optimalPointX} cy={optimalPointY} r="5" fill="#10B981" />
                                    
                                    <circle cx={40 + currentPointX} cy={currentPointY} r="8" fill="#f59e0b" stroke="white" strokeWidth="2" />
                                </svg>
                                <p className="text-center text-xs text-gray-500 mt-2">Góc nhìn lớn nhất tại khoảng cách trung bình nhân.</p>
                             </div>
                         </div>
                     </div>
                </div>
             </div>
        </div>
    );
}


// --- MAIN COMPONENT: SIMULATION DASHBOARD ---
const SimulationContent: React.FC = () => {
    const [activeSimulation, setActiveSimulation] = useState<'box' | 'can' | 'fence' | 'path' | 'wire' | 'view' | null>(null);

    if (activeSimulation === 'box') {
        return <BoxOptimization onBack={() => setActiveSimulation(null)} />;
    }

    if (activeSimulation === 'can') {
        return <CanOptimization onBack={() => setActiveSimulation(null)} />;
    }

    if (activeSimulation === 'fence') {
        return <FenceOptimization onBack={() => setActiveSimulation(null)} />;
    }

    if (activeSimulation === 'path') {
        return <PathOptimization onBack={() => setActiveSimulation(null)} />;
    }

    if (activeSimulation === 'wire') {
        return <WireOptimization onBack={() => setActiveSimulation(null)} />;
    }

    if (activeSimulation === 'view') {
        return <ViewingAngleOptimization onBack={() => setActiveSimulation(null)} />;
    }

    return (
        <div className="max-w-5xl mx-auto opacity-0 animate-fade-in pb-12">
            <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Phòng Thí Nghiệm Ảo
                </h1>
                <p className="mt-4 text-xl text-gray-600">
                    Tương tác trực quan để hiểu sâu sắc bản chất của các bài toán tối ưu.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
                {/* Card 1: Box Optimization */}
                <div 
                    onClick={() => setActiveSimulation('box')}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-indigo-100 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '200ms' }}
                >
                    <div className="h-48 bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                        <CubeIcon className="w-20 h-20 text-indigo-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">Chiếc Hộp Tối Ưu</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Cắt góc tấm bìa để tạo hộp thể tích lớn nhất. Bài toán kinh điển về thể tích.
                        </p>
                        <div className="text-sm text-indigo-600 font-bold flex items-center">
                            Khám phá ngay <span className="ml-1">→</span>
                        </div>
                    </div>
                </div>

                {/* Card 2: Can Optimization */}
                <div 
                    onClick={() => setActiveSimulation('can')}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-teal-100 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '300ms' }}
                >
                    <div className="h-48 bg-teal-50 flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                        <CylinderIcon className="w-20 h-20 text-teal-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">Thiết Kế Lon Nước</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Tối thiểu hóa vật liệu vỏ lon với thể tích cố định. Ứng dụng thực tế trong công nghiệp.
                        </p>
                        <div className="text-sm text-teal-600 font-bold flex items-center">
                            Khám phá ngay <span className="ml-1">→</span>
                        </div>
                    </div>
                </div>

                {/* Card 3: Fence Optimization */}
                <div 
                    onClick={() => setActiveSimulation('fence')}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-amber-100 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '400ms' }}
                >
                    <div className="h-48 bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                        <FenceIcon className="w-20 h-20 text-amber-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">Hàng Rào Tối Ưu</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Tối đa hóa diện tích đất rào ven sông. Bài toán tối ưu diện tích cơ bản.
                        </p>
                        <div className="text-sm text-amber-600 font-bold flex items-center">
                            Khám phá ngay <span className="ml-1">→</span>
                        </div>
                    </div>
                </div>

                 {/* Card 4: Path Optimization */}
                 <div 
                    onClick={() => setActiveSimulation('path')}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-rose-100 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '500ms' }}
                >
                    <div className="h-48 bg-rose-50 flex items-center justify-center group-hover:bg-rose-100 transition-colors">
                        <MapIcon className="w-20 h-20 text-rose-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors">Đường Đi Tối Ưu</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Tìm điểm xuống nước để cứu hộ nhanh nhất. Ứng dụng nguyên lý Fermat.
                        </p>
                        <div className="text-sm text-rose-600 font-bold flex items-center">
                            Khám phá ngay <span className="ml-1">→</span>
                        </div>
                    </div>
                </div>

                {/* Card 5: Wire Optimization */}
                <div 
                    onClick={() => setActiveSimulation('wire')}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-purple-100 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '600ms' }}
                >
                    <div className="h-48 bg-purple-50 flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                        <ShapesIcon className="w-20 h-20 text-purple-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">Bài Toán Cắt Dây</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Cắt dây làm hình vuông và tròn. So sánh Cực đại (biên) và Cực tiểu (giữa).
                        </p>
                        <div className="text-sm text-purple-600 font-bold flex items-center">
                            Khám phá ngay <span className="ml-1">→</span>
                        </div>
                    </div>
                </div>

                 {/* Card 6: Viewing Angle Optimization */}
                 <div 
                    onClick={() => setActiveSimulation('view')}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-cyan-100 overflow-hidden cursor-pointer transition-all duration-300 transform hover:-translate-y-2 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '700ms' }}
                >
                    <div className="h-48 bg-cyan-50 flex items-center justify-center group-hover:bg-cyan-100 transition-colors">
                        <EyeIcon className="w-20 h-20 text-cyan-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors">Góc Nhìn Tối Ưu</h3>
                        <p className="text-sm text-gray-600 leading-relaxed mb-4">
                            Tìm vị trí đứng để ngắm tranh rõ nhất. Bài toán Regiomontanus kinh điển.
                        </p>
                        <div className="text-sm text-cyan-600 font-bold flex items-center">
                            Khám phá ngay <span className="ml-1">→</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SimulationContent;
