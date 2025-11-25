
import React, { useState } from 'react';

const TargetIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
    </svg>
);
const FenceIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18m-4-1-4-1m8 2 4-1M4 6h16M4 12h16M4 18h16" />
    </svg>
);
const MapIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 16.382V5.618a1 1 0 00-1.447-.894L15 7m-6 10l6-3m0 0V7" />
    </svg>
);
const TrophyIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11 1.046A1 1 0 0112 2v2.667l4 4a1 1 0 01-1.414 1.414l-4-4V2zM12 21v-2.667l-4-4a1 1 0 011.414-1.414l4 4V21zM5.879 9.879a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const LinearProgrammingContent: React.FC = () => {
    const [revealedStep, setRevealedStep] = useState<number>(0);

    const caseStudySteps = [
        {
            title: "Xác định biến và hàm mục tiêu",
            content: "Gọi x là số bàn và y là số ghế sản xuất. Lợi nhuận P = 400x + 250y. Ta cần tối đa hóa P."
        },
        {
            title: "Thiết lập các ràng buộc",
            content: "Ràng buộc về gỗ: 2x + 1y <= 100. Ràng buộc về thời gian: 3x + 2y <= 180. Điều kiện không âm: x >= 0, y >= 0."
        },
        {
            title: "Vẽ miền khả thi",
            content: "Vẽ các đường thẳng d1: 2x+y=100 và d2: 3x+2y=180 trên hệ trục tọa độ Oxy. Miền khả thi là tứ giác OABC với các đỉnh O(0,0), A(50,0), B(20,60), C(0,90)."
        },
        {
            title: "Tìm điểm tối ưu",
            content: "Tính giá trị của P tại các đỉnh: P(O)=0; P(A)=20000; P(B)=400*20+250*60 = 23000; P(C)=22500."
        },
        {
            title: "Kết luận",
            content: "Giá trị P lớn nhất là 23000 tại B(20,60). Vậy, xưởng nên sản xuất 20 bàn và 60 ghế để đạt lợi nhuận tối đa là 23.000 (nghìn đồng)."
        }
    ];
    
    return (
        <div className="max-w-4xl mx-auto opacity-0 animate-fade-in">
             {/* --- HEADER --- */}
             <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Quy hoạch tuyến tính
                </h1>
                <h2 className="text-2xl md:text-3xl font-bold text-green-600 mt-2">
                    Vạch Ra Chiến Lược Tối Ưu
                </h2>
            </div>

            {/* --- ANALOGY SECTION --- */}
            <div className="bg-white p-8 rounded-2xl shadow-sm mb-12 border border-gray-100 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Câu chuyện Nhà Hoạch Định Tài Ba</h3>
                <p className="text-lg text-gray-700 leading-relaxed text-justify">
                    Hãy hình dung bạn là một nhà hoạch định chiến lược cho một xưởng sản xuất, một nông trại, hay thậm chí là một chiến dịch marketing. Bạn có một mục tiêu rõ ràng: lợi nhuận cao nhất, chi phí thấp nhất, hoặc tầm ảnh hưởng rộng nhất. Tuy nhiên, bạn không có nguồn lực vô hạn. Bạn bị giới hạn bởi ngân sách, thời gian, nhân công, và nguyên vật liệu.
                    <br /><br />
                    Làm thế nào để phân bổ các nguồn lực ít ỏi này một cách thông minh nhất để đạt được mục tiêu? Đây chính là bài toán cốt lõi của **Quy hoạch tuyến tính**. Nó là nghệ thuật tìm ra phương án tốt nhất trong một "bản đồ" được vạch ra bởi những giới hạn (ràng buộc) của bạn.
                </p>
            </div>

            {/* --- CORE CONCEPTS --- */}
            <div className="mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
                 <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Giải Mã "Bản Đồ Chiến Lược"</h3>
                 <div className="grid md:grid-cols-2 gap-8">
                    <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg"><TargetIcon className="w-7 h-7" /></div>
                        <div>
                            <h4 className="text-xl font-bold">Hàm Mục Tiêu</h4>
                            <p className="text-gray-600 mt-1 text-justify">Là "la bàn" của bạn, chỉ rõ đại lượng cần tối đa hóa (lợi nhuận) hoặc tối thiểu hóa (chi phí).</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg"><FenceIcon className="w-7 h-7" /></div>
                        <div>
                            <h4 className="text-xl font-bold">Các Ràng Buộc</h4>
                            <p className="text-gray-600 mt-1 text-justify">Là những "đường biên giới" trên bản đồ, thể hiện sự giới hạn về nguồn lực (thời gian, tiền bạc, vật liệu).</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg"><MapIcon className="w-7 h-7" /></div>
                        <div>
                            <h4 className="text-xl font-bold">Miền Khả Thi</h4>
                            <p className="text-gray-600 mt-1 text-justify">Là "vùng đất hứa" trên bản đồ, chứa tất cả các phương án khả thi mà không vi phạm bất kỳ ràng buộc nào.</p>
                        </div>
                    </div>
                     <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg"><TrophyIcon className="w-7 h-7" /></div>
                        <div>
                            <h4 className="text-xl font-bold">Điểm Tối Ưu</h4>
                            <p className="text-gray-600 mt-1 text-justify">Điều kỳ diệu là "kho báu" (lời giải tốt nhất) luôn nằm tại một trong các "tiền đồn" (đỉnh) của miền khả thi.</p>
                        </div>
                    </div>
                 </div>
            </div>
            
            {/* --- VISUAL GRAPH --- */}
            <div className="bg-white p-8 rounded-2xl shadow-sm mb-12 border border-gray-100 opacity-0 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
                 <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">Trực Quan Hóa Miền Khả Thi</h3>
                 <p className="text-lg text-gray-600 text-center mb-6">Mỗi ràng buộc là một đường thẳng. Miền nghiệm của hệ bất phương trình chính là phần giao của các nửa mặt phẳng, tạo thành một đa giác lồi.</p>
                 <div className="w-full flex justify-center">
                     <svg width="100%" viewBox="0 0 400 300" className="max-w-md">
                        {/* Axes */}
                        <line x1="20" y1="280" x2="380" y2="280" stroke="#9CA3AF" strokeWidth="2" markerEnd="url(#arrow)"/>
                        <line x1="20" y1="280" x2="20" y2="20" stroke="#9CA3AF" strokeWidth="2" markerEnd="url(#arrow)"/>
                        <text x="385" y="285">x</text>
                        <text x="10" y="15">y</text>

                        {/* Constraints lines */}
                        <line x1="20" y1="230" x2="170" y2="20" stroke="#3B82F6" strokeWidth="2" />
                        <text x="175" y="25" fill="#3B82F6" fontSize="12">3x+2y=180</text>
                        <line x1="20" y1="80" x2="220" y2="280" stroke="#EF4444" strokeWidth="2"/>
                        <text x="225" y="285" fill="#EF4444" fontSize="12">2x+y=100</text>

                        {/* Feasible Region */}
                        <polygon points="20,280 120,280 70,130 20,80" fill="#10B981" fillOpacity="0.3" />
                        <text x="50" y="180" fill="#10B981" fontWeight="bold">Miền khả thi</text>

                        {/* Optimal Points */}
                        <circle cx="20" cy="80" r="4" fill="black" />
                        <text x="25" y="75" fontSize="12">C(0,90)</text>
                        <circle cx="70" cy="130" r="4" fill="black" />
                         <text x="75" y="125" fontSize="12">B(20,60)</text>
                        <circle cx="120" cy="280" r="4" fill="black" />
                         <text x="125" y="275" fontSize="12">A(50,0)</text>
                        <circle cx="20" cy="280" r="4" fill="black" />
                         <text x="25" y="295" fontSize="12">O(0,0)</text>

                        <defs>
                            <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                <path d="M 0 0 L 10 5 L 0 10 z" fill="#9CA3AF" />
                            </marker>
                        </defs>
                     </svg>
                 </div>
            </div>

            {/* --- INTERACTIVE CASE STUDY --- */}
             <div className="bg-white p-8 rounded-2xl shadow-lg mb-12 border-2 border-green-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '900ms' }}>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Case Study Tương Tác: Xưởng Thủ Công Tối Ưu</h3>
                <p className="text-lg text-gray-700 leading-relaxed text-justify mb-8">
                    Một xưởng mộc sản xuất bàn và ghế. Để làm 1 bàn cần <strong>2m² gỗ</strong> và <strong>3 giờ công</strong>, lãi <strong>400 nghìn</strong>. Để làm 1 ghế cần <strong>1m² gỗ</strong> và <strong>2 giờ công</strong>, lãi <strong>250 nghìn</strong>. Mỗi tuần xưởng có <strong>100m² gỗ</strong> và <strong>180 giờ công</strong>. Cần sản xuất bao nhiêu bàn, bao nhiêu ghế để lợi nhuận tối đa?
                </p>

                <div className="space-y-4">
                    {caseStudySteps.map((step, index) => (
                        <div key={index} className={`transition-opacity duration-700 ${revealedStep >= index ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                             <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                                <h4 className="font-bold text-green-700 mb-2">Bước {index + 1}: {step.title}</h4>
                                <p className="text-gray-800 text-justify">{step.content}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {revealedStep < caseStudySteps.length && (
                    <div className="text-center mt-8">
                        <button
                            onClick={() => setRevealedStep(prev => prev + 1)}
                            className="bg-green-600 text-white font-bold py-3 px-8 rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                        >
                            Tiết lộ bước tiếp theo
                        </button>
                    </div>
                )}
                 {revealedStep === caseStudySteps.length && (
                     <div className="text-center mt-8 p-4 bg-green-100 text-green-800 rounded-lg font-semibold border border-green-200">
                        Hoàn tất! Bạn đã tìm ra chiến lược sản xuất tối ưu.
                    </div>
                 )}
            </div>

        </div>
    );
}

export default LinearProgrammingContent;
