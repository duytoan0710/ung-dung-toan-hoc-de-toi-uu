
import React, { useState, useMemo } from 'react';

const FactoryIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
);
const TruckIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2h8l2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h2a1 1 0 001-1V7a1 1 0 00-1-1h-2" />
    </svg>
);
const CogIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const ChartPieIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
    </svg>
);
const ChevronDownIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);


const examples = [
    {
        field: "Kinh Tế & Sản Xuất",
        problem: "Một nhà máy sản xuất hai loại sản phẩm A và B. Mỗi sản phẩm cần đi qua hai công đoạn: lắp ráp và hoàn thiện, với thời gian giới hạn cho mỗi công đoạn. Lợi nhuận từ mỗi sản phẩm là khác nhau. Cần sản xuất bao nhiêu sản phẩm mỗi loại để tối đa hóa tổng lợi nhuận?",
        tool: "Quy hoạch tuyến tính",
        analysis: "Ta đặt x, y là số lượng sản phẩm A, B. Hàm mục tiêu là hàm lợi nhuận P(x,y) = (lợi nhuận A)*x + (lợi nhuận B)*y. Các ràng buộc là các bất phương trình về thời gian lắp ráp và hoàn thiện. Bằng cách vẽ miền khả thi và xét các đỉnh, ta tìm được cặp (x, y) mang lại lợi nhuận cao nhất.",
        icon: <FactoryIcon className="w-8 h-8 text-white" />,
        color: "blue"
    },
    {
        field: "Hậu Cần & Vận Tải",
        problem: "Một công ty giao hàng cần vận chuyển hàng từ kho đến nhiều địa điểm khác nhau. Chi phí vận chuyển phụ thuộc vào quãng đường. Làm thế nào để tìm ra lộ trình giao hàng ngắn nhất, đi qua tất cả các điểm và quay về kho để tối thiểu hóa chi phí xăng dầu và thời gian?",
        tool: "Tối ưu bằng Đạo hàm (và các thuật toán)",
        analysis: "Đây là một biến thể của 'Bài toán người bán hàng'. Trong các trường hợp đơn giản, ta có thể mô hình hóa quãng đường dưới dạng một hàm số theo một biến nào đó (ví dụ: góc đi, vị trí giao điểm) và dùng đạo hàm để tìm cực tiểu. Trong thực tế, các thuật toán phức tạp hơn được sử dụng, nhưng nguyên lý tìm điểm tối ưu vẫn là cốt lõi.",
        icon: <TruckIcon className="w-8 h-8 text-white" />,
        color: "green"
    },
    {
        field: "Thiết Kế & Kỹ Thuật",
        problem: "Một công ty nước giải khát muốn thiết kế một lon hình trụ có thể tích cho trước là 330ml. Để tiết kiệm chi phí sản xuất, họ cần tìm ra bán kính và chiều cao của lon sao cho diện tích bề mặt (lượng vật liệu cần dùng) là nhỏ nhất.",
        tool: "Tối ưu bằng Đạo hàm",
        analysis: "Ta thiết lập hàm diện tích bề mặt S theo bán kính r và chiều cao h. Từ công thức thể tích V (ràng buộc), ta biểu diễn h theo r. Khi đó, hàm S chỉ còn phụ thuộc vào biến r. Ta tìm đạo hàm S'(r), cho S'(r) = 0 để tìm bán kính r tối ưu, từ đó suy ra chiều cao h tương ứng.",
        icon: <CogIcon className="w-8 h-8 text-white" />,
        color: "purple"
    },
    {
        field: "Tài Chính & Đầu Tư",
        problem: "Một nhà đầu tư có một khoản tiền và muốn phân bổ vào hai loại cổ phiếu: một loại rủi ro cao - lợi nhuận kỳ vọng lớn, và một loại an toàn - lợi nhuận kỳ vọng thấp. Có các quy tắc như: 'không đầu tư quá 70% vào cổ phiếu rủi ro'. Làm thế nào để phân bổ vốn để tối đa hóa lợi nhuận kỳ vọng?",
        tool: "Quy hoạch tuyến tính",
        analysis: "Đặt x, y là số tiền đầu tư vào mỗi loại cổ phiếu. Hàm mục tiêu là tổng lợi nhuận kỳ vọng. Các ràng buộc bao gồm tổng vốn đầu tư và các quy tắc giới hạn. Miền khả thi sẽ cho thấy các cách phân bổ vốn hợp lệ, và điểm tối ưu ở đỉnh sẽ chỉ ra chiến lược phân bổ tốt nhất.",
        icon: <ChartPieIcon className="w-8 h-8 text-white" />,
        color: "red"
    }
];

const ProfitSimulation: React.FC = () => {
    const [price, setPrice] = useState(110);
    const [revealedStep, setRevealedStep] = useState<number>(0);

    const data = useMemo(() => {
        const p = price;
        const quantity = Math.max(0, 1000 - 5 * p);
        const revenue = p * quantity;
        const cost = 5000 + 20 * quantity;
        const profit = revenue - cost;
        return { quantity, revenue, cost, profit };
    }, [price]);

    const profitFunction = (p: number) => -5 * p * p + 1100 * p - 25000;
    const maxProfit = profitFunction(110);

    const priceToX = (p: number) => 30 + ((p - 40) / (180 - 40)) * 440;
    const profitToY = (prof: number) => 280 - (prof / (maxProfit * 1.1)) * 250;

    let pathD = 'M ' + priceToX(40) + ' ' + profitToY(profitFunction(40));
    for (let p = 41; p <= 180; p++) {
        pathD += ' L ' + priceToX(p) + ' ' + profitToY(profitFunction(p));
    }

    const caseStudySteps = [
        {
            title: "Xây dựng hàm Doanh thu, Chi phí, Lợi nhuận",
            content: "Doanh thu R = Giá * Số lượng = p * (1000 - 5p) = 1000p - 5p². Chi phí C = 5000 + 20 * (1000 - 5p) = 25000 - 100p. Lợi nhuận P(p) = R - C = (1000p - 5p²) - (25000 - 100p) = -5p² + 1100p - 25000."
        },
        {
            title: "Tìm đạo hàm của hàm Lợi nhuận",
            content: "Ta cần tìm điểm mà lợi nhuận đạt cực đại, tức là nơi 'độ dốc' của đồ thị lợi nhuận bằng 0. Ta tính đạo hàm của P(p): P'(p) = -10p + 1100."
        },
        {
            title: "Giải phương trình P'(p) = 0",
            content: "Để tìm điểm cực đại, ta giải phương trình: -10p + 1100 = 0. Dễ dàng tìm được p = 110."
        },
        {
            title: "Kết luận",
            content: "Giá bán tối ưu để đạt lợi nhuận cao nhất là 110 (đơn vị tiền tệ). Với mức giá này, lợi nhuận tối đa đạt được là P(110) = 35,500. Bạn có thể kiểm tra lại bằng cách kéo thanh trượt về đúng vị trí 110!"
        }
    ];

    return (
        <div className="mt-16 bg-amber-50 p-8 rounded-2xl shadow-lg border-2 border-amber-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '1000ms' }}>
            <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">Case Study (Đạo Hàm): Tối Ưu Hóa Lợi Nhuận</h3>
            <p className="text-lg text-gray-700 leading-relaxed text-center mb-8">
                Một startup ra mắt sản phẩm mới. Nghiên cứu thị trường cho thấy hàm cầu là <span className="font-mono bg-amber-100 p-1 rounded">Q(p) = 1000 - 5p</span> (số lượng bán phụ thuộc giá <span className="font-mono">p</span>). Chi phí sản xuất được tính bằng <span className="font-mono bg-amber-100 p-1 rounded">C(Q) = 5000 + 20Q</span>. Hãy tìm giá bán tối ưu!
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-inner border border-gray-200">
                <h4 className="text-xl font-bold text-amber-700 mb-4 text-center">Mô Phỏng Tương Tác</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Controls and Stats */}
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="price-slider" className="block font-semibold mb-2 text-gray-700">Giá Bán (p): {price}</label>
                            <input
                                id="price-slider"
                                type="range"
                                min="40"
                                max="180"
                                value={price}
                                onChange={(e) => setPrice(Number(e.target.value))}
                                className="w-full h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-3 rounded-lg border">
                                <p className="text-sm text-gray-500">Số lượng bán</p>
                                <p className="text-lg font-bold text-gray-800">{data.quantity.toFixed(0)}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg border">
                                <p className="text-sm text-gray-500">Doanh thu</p>
                                <p className="text-lg font-bold text-green-600">{data.revenue.toFixed(0)}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded-lg border">
                                <p className="text-sm text-gray-500">Tổng chi phí</p>
                                <p className="text-lg font-bold text-red-600">{data.cost.toFixed(0)}</p>
                            </div>
                            <div className="bg-amber-100 p-3 rounded-lg border-2 border-amber-300">
                                <p className="text-sm text-amber-800 font-semibold">Lợi nhuận</p>
                                <p className="text-xl font-extrabold text-amber-900">{data.profit.toFixed(0)}</p>
                            </div>
                        </div>
                    </div>
                    {/* Chart */}
                    <div className="w-full">
                         <svg width="100%" viewBox="0 0 500 300">
                            <line x1="30" y1="280" x2="480" y2="280" stroke="#9CA3AF" strokeWidth="1.5" />
                            <line x1="30" y1="280" x2="30" y2="20" stroke="#9CA3AF" strokeWidth="1.5" />
                            <text x="485" y="285" fontSize="12" fill="#555">Giá</text>
                             <text x="5" y="15" fontSize="12" fill="#555">Lợi nhuận</text>
                            
                            <path d={pathD} stroke="#fbbf24" strokeWidth="3" fill="none" />
                            
                            <line x1={priceToX(110)} y1={profitToY(0)} x2={priceToX(110)} y2={profitToY(maxProfit)} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                            <circle cx={priceToX(110)} cy={profitToY(maxProfit)} r="5" fill="#10B981" />
                            <text x={priceToX(110) + 5} y={profitToY(maxProfit)} fontSize="12" fill="#10B981" fontWeight="bold">Điểm tối ưu</text>

                            <circle cx={priceToX(price)} cy={profitToY(data.profit)} r="6" fill="#f97316" stroke="white" strokeWidth="2" />
                         </svg>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <h4 className="text-xl font-bold text-amber-700 mb-4 text-center">Phân Tích Toán Học</h4>
                <div className="space-y-4">
                     {caseStudySteps.map((step, index) => (
                        <div key={index} className={`transition-opacity duration-700 ${revealedStep >= index ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                             <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm">
                                <h4 className="font-bold text-amber-800 mb-2">Bước {index + 1}: {step.title}</h4>
                                <p className="text-gray-800 text-justify" dangerouslySetInnerHTML={{ __html: step.content }}></p>
                            </div>
                        </div>
                    ))}
                </div>
                 {revealedStep < caseStudySteps.length && (
                    <div className="text-center mt-6">
                        <button
                            onClick={() => setRevealedStep(prev => prev + 1)}
                            className="bg-amber-500 text-white font-bold py-2 px-6 rounded-full hover:bg-amber-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                            Tiết lộ bước giải
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const ProductionSimulation: React.FC = () => {
    const [revealedStep, setRevealedStep] = useState<number>(0);
    const [hoveredVertex, setHoveredVertex] = useState<{ id: string; x: number; y: number; profit: number; label: string; } | null>(null);

    const caseStudySteps = [
        {
            title: "Xác định biến và hàm mục tiêu",
            content: "Gọi <strong>x</strong> là số bàn và <strong>y</strong> là số ghế sản xuất. Lợi nhuận P = 400x + 250y. Ta cần tối đa hóa P."
        },
        {
            title: "Thiết lập các ràng buộc",
            content: "Ràng buộc về gỗ: 2x + y ≤ 100. <br/>Ràng buộc về thời gian: 3x + 2y ≤ 180. <br/>Điều kiện không âm: x ≥ 0, y ≥ 0."
        },
        {
            title: "Xác định các đỉnh của miền khả thi",
            content: "Miền khả thi là tứ giác OABC với các đỉnh: O(0,0), A(50,0), B(20,60), và C(0,90)."
        },
        {
            title: "Kiểm tra lợi nhuận tại các đỉnh",
            content: "Tính giá trị của P tại các đỉnh: <br/>P(O) = 0 <br/>P(A) = 20,000 <br/>P(B) = 400*20 + 250*60 = 23,000 <br/>P(C) = 22,500. <br/>Hãy di chuột qua các đỉnh trên biểu đồ để xem!"
        },
        {
            title: "Kết luận",
            content: "Lợi nhuận lớn nhất là <strong>23,000</strong> (nghìn đồng) tại đỉnh B(20,60). Vậy, xưởng nên sản xuất <strong>20 bàn</strong> và <strong>60 ghế</strong> để đạt lợi nhuận tối đa."
        }
    ];

    // SVG coordinate calculations
    const scaleX = 350 / 70; // 70 units on x-axis
    const scaleY = 250 / 110; // 110 units on y-axis
    const origin = { x: 30, y: 280 };

    const toSvgCoords = (mathX: number, mathY: number) => ({
        x: origin.x + mathX * scaleX,
        y: origin.y - mathY * scaleY
    });

    const vertices = [
        { id: 'O', mathX: 0, mathY: 0, label: 'O(0, 0)', profit: 0 },
        { id: 'A', mathX: 50, mathY: 0, label: 'A(50, 0)', profit: 20000 },
        { id: 'B', mathX: 20, mathY: 60, label: 'B(20, 60)', profit: 23000 },
        { id: 'C', mathX: 0, mathY: 90, label: 'C(0, 90)', profit: 22500 }
    ].map(v => ({...v, ...toSvgCoords(v.mathX, v.mathY)}));

    const optimalVertex = vertices.find(v => v.id === 'B');

    return (
        <div className="mt-16 bg-green-50 p-8 rounded-2xl shadow-lg border-2 border-green-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '1200ms' }}>
            <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">Case Study (Quy hoạch tuyến tính): Tối Ưu Hóa Sản Xuất</h3>
            <p className="text-lg text-gray-700 leading-relaxed text-center mb-8">
                Một xưởng mộc có <strong>100m² gỗ</strong> và <strong>180 giờ công</strong>. Sản xuất 1 bàn cần 2m² gỗ, 3 giờ công, lãi 400k. Sản xuất 1 ghế cần 1m² gỗ, 2 giờ công, lãi 250k. Cần sản xuất bao nhiêu để lãi nhất?
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-inner border border-gray-200">
                <h4 className="text-xl font-bold text-green-700 mb-4 text-center">Biểu Đồ Tương Tác Miền Khả Thi</h4>
                <div className="w-full flex justify-center relative">
                    <svg width="100%" viewBox="0 0 400 300" className="max-w-md">
                        {/* Axes */}
                        <line x1={origin.x} y1={origin.y} x2="380" y2={origin.y} stroke="#9CA3AF" strokeWidth="1.5" />
                        <line x1={origin.x} y1={origin.y} x2={origin.x} y2="20" stroke="#9CA3AF" strokeWidth="1.5" />
                        <text x="385" y={origin.y + 5} fontSize="12" fill="#555">Số bàn (x)</text>
                        <text x={origin.x - 10} y="15" fontSize="12" fill="#555" transform={`rotate(-90, ${origin.x - 10}, 15)`}>Số ghế (y)</text>

                        {/* Feasible Region Polygon */}
                        <polygon
                            points={`${toSvgCoords(0, 0).x},${toSvgCoords(0, 0).y} ${toSvgCoords(50, 0).x},${toSvgCoords(50, 0).y} ${toSvgCoords(20, 60).x},${toSvgCoords(20, 60).y} ${toSvgCoords(0, 90).x},${toSvgCoords(0, 90).y}`}
                            fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="2"
                        />
                        <text x={toSvgCoords(10, 40).x} y={toSvgCoords(10, 40).y} fill="#059669" fontWeight="bold">Miền khả thi</text>

                        {/* Vertices */}
                        {vertices.map(v => (
                            <circle
                                key={v.id}
                                cx={v.x}
                                cy={v.y}
                                r={v.id === 'B' ? 8 : 6}
                                fill={v.id === 'B' ? '#f59e0b' : '#10B981'}
                                stroke="white"
                                strokeWidth="2"
                                className="cursor-pointer"
                                onMouseEnter={() => setHoveredVertex({ id: v.id, x: v.x, y: v.y, profit: v.profit, label: v.label })}
                                onMouseLeave={() => setHoveredVertex(null)}
                            />
                        ))}

                        {/* Tooltip */}
                        {hoveredVertex && (
                            <g transform={`translate(${hoveredVertex.x + 10}, ${hoveredVertex.y - 30})`}>
                                <rect x="0" y="0" width="130" height="50" rx="5" fill="rgba(0,0,0,0.75)" />
                                <text x="10" y="20" fill="white" fontSize="12" fontWeight="bold">{hoveredVertex.label}</text>
                                <text x="10" y="40" fill="#a7f3d0" fontSize="12">Lợi nhuận: {hoveredVertex.profit.toLocaleString()}</text>
                            </g>
                        )}
                        
                        {optimalVertex && (
                             <text x={optimalVertex.x + 15} y={optimalVertex.y} fill="#d97706" fontWeight="bold" fontSize="12">Tối ưu!</text>
                        )}
                    </svg>
                </div>
            </div>

            <div className="mt-8">
                <h4 className="text-xl font-bold text-green-700 mb-4 text-center">Phân Tích Toán Học</h4>
                 <div className="space-y-4">
                     {caseStudySteps.map((step, index) => (
                        <div key={index} className={`transition-opacity duration-700 ${revealedStep >= index ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                             <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm">
                                <h4 className="font-bold text-green-800 mb-2">Bước {index + 1}: {step.title}</h4>
                                <p className="text-gray-800 text-justify" dangerouslySetInnerHTML={{ __html: step.content }}></p>
                            </div>
                        </div>
                    ))}
                </div>
                 {revealedStep < caseStudySteps.length && (
                    <div className="text-center mt-6">
                        <button
                            onClick={() => setRevealedStep(prev => prev + 1)}
                            className="bg-green-600 text-white font-bold py-2 px-6 rounded-full hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                            Tiết lộ bước giải
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

const RealWorldExamplesContent: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAnalysis = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    
    const colorClasses = {
        blue: {
            bg: 'bg-blue-600',
            border: 'border-blue-200',
            text: 'text-blue-700',
            hoverBg: 'hover:bg-blue-700'
        },
        green: {
            bg: 'bg-green-600',
            border: 'border-green-200',
            text: 'text-green-700',
            hoverBg: 'hover:bg-green-700'
        },
        purple: {
            bg: 'bg-purple-600',
            border: 'border-purple-200',
            text: 'text-purple-700',
            hoverBg: 'hover:bg-purple-700'
        },
        red: {
            bg: 'bg-red-600',
            border: 'border-red-200',
            text: 'text-red-700',
            hoverBg: 'hover:bg-red-700'
        },
    };

    return (
        <div className="max-w-4xl mx-auto opacity-0 animate-fade-in">
             {/* --- HEADER --- */}
             <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Ví dụ thực tiễn
                </h1>
                <h2 className="text-2xl md:text-3xl font-bold text-purple-600 mt-2">
                    Toán Học Ngoài Sách Vở
                </h2>
            </div>
            
            {/* --- INTRO --- */}
            <div className="bg-white p-8 rounded-2xl shadow-sm mb-12 border border-gray-100 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <p className="text-lg text-gray-700 leading-relaxed text-justify">
                    Lý thuyết thật tuyệt vời, nhưng sức mạnh thực sự của toán học chỉ được bộc lộ khi nó được áp dụng để giải quyết những vấn đề cụ thể trong cuộc sống. Trong phần này, chúng ta sẽ cùng khám phá cách các công cụ tối ưu hóa mà bạn vừa học được vận dụng trong các ngành nghề khác nhau, từ nhà máy sản xuất cho đến thị trường tài chính. Hãy xem toán học đang "giải cứu" thế giới thực như thế nào nhé!
                </p>
            </div>

            {/* --- EXAMPLES GRID --- */}
            <div className="space-y-8">
                {examples.map((example, index) => {
                    const colors = colorClasses[example.color as keyof typeof colorClasses] || colorClasses.blue;
                    const isOpen = openIndex === index;

                    return (
                        <div key={index} className={`bg-white p-6 rounded-2xl shadow-md border-2 ${isOpen ? colors.border : 'border-transparent'} transition-all duration-300 opacity-0 animate-fade-in-up`} style={{ animationDelay: `${500 + index * 150}ms` }}>
                            <div className="flex items-start space-x-6">
                                <div className={`flex-shrink-0 w-16 h-16 rounded-full ${colors.bg} flex items-center justify-center shadow-lg`}>
                                    {example.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-gray-900">{example.field}</h3>
                                    <p className="mt-2 text-gray-700 leading-relaxed text-justify">{example.problem}</p>
                                </div>
                            </div>
                            
                            <div className="mt-4">
                                <button
                                    onClick={() => toggleAnalysis(index)}
                                    className={`w-full flex justify-between items-center text-left p-3 rounded-lg ${colors.bg} text-white font-semibold transition-all duration-300 shadow-md transform hover:scale-105 ${colors.hoverBg}`}
                                >
                                    <span>Xem Phân Tích</span>
                                    <ChevronDownIcon className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                                </button>
                                
                                <div 
                                    className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 mt-4' : 'max-h-0'}`}
                                >
                                    <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                                        <h4 className={`font-bold ${colors.text} mb-2`}>Công Cụ Sử Dụng: {example.tool}</h4>
                                        <p className="text-gray-800 text-justify">{example.analysis}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            {/* --- INTERACTIVE CASE STUDIES --- */}
            <ProfitSimulation />
            <ProductionSimulation />
        </div>
    );
}

export default RealWorldExamplesContent;
