
import React, { useState, useMemo } from 'react';

const PenToolIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
    </svg>
);
const SigmaIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M13 3l6 6m0 0l-6 6m6-6H3" />
    </svg>
);
const LinkIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
);
const SearchIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);
const CheckCircleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const ProfitSimulationCaseStudy: React.FC = () => {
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
        <div className="mt-16 bg-blue-50 p-8 rounded-2xl shadow-lg border-2 border-blue-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '900ms' }}>
            <h3 className="text-3xl font-bold text-gray-900 mb-2 text-center">Ví dụ Thực Tế Chuyên Sâu: Tối Ưu Hóa Lợi Nhuận</h3>
            <p className="text-lg text-gray-700 leading-relaxed text-center mb-8">
                Một startup ra mắt sản phẩm mới. Nghiên cứu thị trường cho thấy hàm cầu là <span className="font-mono bg-blue-100 p-1 rounded">Q(p) = 1000 - 5p</span> (số lượng bán phụ thuộc giá <span className="font-mono">p</span>). Chi phí sản xuất được tính bằng <span className="font-mono bg-blue-100 p-1 rounded">C(Q) = 5000 + 20Q</span>. Hãy tìm giá bán tối ưu!
            </p>
            
            <div className="bg-white p-6 rounded-xl shadow-inner border border-gray-200">
                <h4 className="text-xl font-bold text-blue-700 mb-4 text-center">Mô Phỏng Tương Tác</h4>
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
                                className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer"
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
                            <div className="bg-blue-100 p-3 rounded-lg border-2 border-blue-300">
                                <p className="text-sm text-blue-800 font-semibold">Lợi nhuận</p>
                                <p className="text-xl font-extrabold text-blue-900">{data.profit.toFixed(0)}</p>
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
                            
                            <path d={pathD} stroke="#3b82f6" strokeWidth="3" fill="none" />
                            
                            <line x1={priceToX(110)} y1={profitToY(0)} x2={priceToX(110)} y2={profitToY(maxProfit)} stroke="#10B981" strokeWidth="1.5" strokeDasharray="4" />
                            <circle cx={priceToX(110)} cy={profitToY(maxProfit)} r="5" fill="#10B981" />
                            <text x={priceToX(110) + 5} y={profitToY(maxProfit)} fontSize="12" fill="#10B981" fontWeight="bold">Điểm tối ưu</text>

                            <circle cx={priceToX(price)} cy={profitToY(data.profit)} r="6" fill="#2563eb" stroke="white" strokeWidth="2" />
                         </svg>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <h4 className="text-xl font-bold text-blue-700 mb-4 text-center">Phân Tích Toán Học</h4>
                <div className="space-y-4">
                     {caseStudySteps.map((step, index) => (
                        <div key={index} className={`transition-opacity duration-700 ${revealedStep >= index ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                             <div className="p-5 bg-white rounded-lg border border-gray-200 shadow-sm">
                                <h4 className="font-bold text-blue-800 mb-2">Bước {index + 1}: {step.title}</h4>
                                <p className="text-gray-800 text-justify" dangerouslySetInnerHTML={{ __html: step.content }}></p>
                            </div>
                        </div>
                    ))}
                </div>
                 {revealedStep < caseStudySteps.length && (
                    <div className="text-center mt-6">
                        <button
                            onClick={() => setRevealedStep(prev => prev + 1)}
                            className="bg-blue-600 text-white font-bold py-2 px-6 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                            Tiết lộ bước giải
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};


const DerivativeOptimizationContent: React.FC = () => {
    const blueprintSteps = [
        {
            title: "Bước 1: Mô Hình Hóa",
            description: "Đọc kỹ đề bài, xác định đại lượng cần tối ưu (diện tích, chi phí, lợi nhuận,...) và các biến số liên quan. Vẽ hình minh họa nếu cần.",
            icon: <PenToolIcon className="w-8 h-8 text-white" />
        },
        {
            title: "Bước 2: Xây Dựng Hàm Số",
            description: "Thiết lập một hàm số (hàm mục tiêu) biểu thị đại lượng cần tối ưu theo các biến số đã xác định ở Bước 1.",
            icon: <SigmaIcon className="w-8 h-8 text-white" />
        },
        {
            title: "Bước 3: Tìm Ràng Buộc",
            description: "Xác định các phương trình hoặc bất phương trình thể hiện mối liên hệ, ràng buộc giữa các biến số (ví dụ: chu vi không đổi, thể tích cố định,...).",
            icon: <LinkIcon className="w-8 h-8 text-white" />
        },
        {
            title: "Bước 4: Khảo Sát Hàm Số",
            description: "Sử dụng phương trình ràng buộc để đưa hàm mục tiêu về dạng một biến. Tìm đạo hàm, giải phương trình f'(x)=0 để tìm các điểm tới hạn. Lập bảng biến thiên để xác định điểm cực trị.",
            icon: <SearchIcon className="w-8 h-8 text-white" />
        },
        {
            title: "Bước 5: Kết Luận",
            description: "Dựa vào kết quả khảo sát, đưa ra kết luận cho bài toán, trả lời đúng câu hỏi đề bài yêu cầu và kiểm tra tính hợp lý của kết quả trong bối cảnh thực tế.",
            icon: <CheckCircleIcon className="w-8 h-8 text-white" />
        }
    ];

    return (
        <div className="max-w-4xl mx-auto opacity-0 animate-fade-in">
            {/* --- HEADER --- */}
            <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Tối ưu bằng Đạo hàm
                </h1>
                <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mt-2">
                    Hành Trình Đi Tìm "Điểm Vàng"
                </h2>
            </div>

            {/* --- ANALOGY SECTION --- */}
            <div className="bg-white p-8 rounded-2xl shadow-sm mb-12 border border-gray-100 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Câu chuyện người leo núi</h3>
                <p className="text-lg text-gray-700 leading-relaxed text-justify">
                    Hãy tưởng tượng bạn là một nhà leo núi đang khám phá một dãy núi hùng vĩ, nơi có những đỉnh núi cao chót vót và những thung lũng sâu thẳm. Mục tiêu của bạn là tìm ra điểm cao nhất (tối đa) và điểm thấp nhất (tối thiểu) trong khu vực. Bằng mắt thường, bạn có thể ước lượng, nhưng làm sao để biết chính xác vị trí đó?
                    <br /><br />
                    Khi bạn đi lên dốc, "độ dốc" là dương. Khi xuống dốc, "độ dốc" là âm. Vậy, ngay tại đỉnh núi hoặc đáy thung lũng, nơi địa hình bằng phẳng nhất, "độ dốc" sẽ bằng bao nhiêu? Chính xác, nó bằng 0!
                    <br /><br />
                    Trong toán học, **đạo hàm** chính là chiếc la bàn thần kỳ cho "nhà leo núi" chúng ta. Nó cho biết "độ dốc" (tức tốc độ thay đổi) của một hàm số tại bất kỳ điểm nào. Việc tìm ra nơi đạo hàm bằng 0 chính là chìa khóa để xác định các "đỉnh núi" và "thung lũng" - những điểm tối ưu mà chúng ta đang tìm kiếm.
                </p>
            </div>

            {/* --- CORE CONCEPT VISUALIZATION --- */}
            <div className="bg-white p-8 rounded-2xl shadow-sm mb-12 border border-gray-100 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                 <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Ý Tưởng Cốt Lõi: Khi Sự Thay Đổi Bằng 0</h3>
                <p className="text-lg text-gray-600 text-center mb-6">Tại điểm cực đại (đỉnh) và cực tiểu (đáy), tiếp tuyến của đồ thị hàm số sẽ nằm ngang, tức là có độ dốc bằng 0.</p>
                <div className="w-full flex justify-center">
                    <svg width="100%" viewBox="0 0 450 200" className="max-w-lg">
                        <path d="M 20 150 C 80 10, 150 10, 210 150 S 280 290, 340 150 C 370 100, 400 110, 430 150" stroke="#3B82F6" strokeWidth="3" fill="none" />
                        <circle cx="130" cy="48" r="4" fill="red" />
                        <line x1="90" y1="48" x2="170" y2="48" stroke="red" strokeWidth="2" strokeDasharray="4" />
                        <text x="140" y="40" fill="red" fontSize="12" fontWeight="bold">f'(x) = 0 (Cực đại)</text>

                        <circle cx="275" cy="183" r="4" fill="#10B981" />
                        <line x1="235" y1="183" x2="315" y2="183" stroke="#10B981" strokeWidth="2" strokeDasharray="4" />
                        <text x="285" y="198" fill="#10B981" fontSize="12" fontWeight="bold">f'(x) = 0 (Cực tiểu)</text>
                        
                        <line x1="0" y1="198" x2="450" y2="198" stroke="#9CA3AF" strokeWidth="1" />
                        <line x1="10" y1="0" x2="10" y2="200" stroke="#9CA3AF" strokeWidth="1" />
                    </svg>
                </div>
            </div>

            {/* --- 5-STEP BLUEPRINT --- */}
            <div className="mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
                <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Bí Kíp 5 Bước Chinh Phục Bài Toán Tối Ưu</h3>
                <div className="space-y-8">
                    {blueprintSteps.map((step, index) => (
                        <div key={index} className="flex items-start space-x-6">
                            <div className="flex-shrink-0 w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center z-10 shadow-lg">
                                {step.icon}
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-gray-900">{step.title}</h4>
                                <p className="mt-2 text-gray-600 leading-relaxed text-justify">{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* --- INTERACTIVE CASE STUDY --- */}
            <ProfitSimulationCaseStudy />

        </div>
    );
};

export default DerivativeOptimizationContent;