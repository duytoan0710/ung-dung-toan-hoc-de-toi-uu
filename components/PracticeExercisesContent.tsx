
import React, { useState } from 'react';

const ChevronDownIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);

const AccordionItem: React.FC<{ title: string; isOpen: boolean; onClick: () => void; children: React.ReactNode }> = ({ title, isOpen, onClick, children }) => {
    return (
        <div className="border-b border-gray-200 last:border-b-0">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-4 px-6 text-lg font-medium text-gray-800 hover:bg-gray-50 focus:outline-none"
            >
                <span>{title}</span>
                <ChevronDownIcon className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-screen' : 'max-h-0'}`}
            >
                <div className="p-6 bg-white">
                    {children}
                </div>
            </div>
        </div>
    );
};

const SolutionToggle: React.FC<{children: React.ReactNode}> = ({ children }) => {
    const [isSolutionOpen, setIsSolutionOpen] = useState(false);
    return (
        <div className="mt-6">
            <button 
                onClick={() => setIsSolutionOpen(!isSolutionOpen)}
                className="flex items-center space-x-2 font-bold text-amber-700 hover:text-amber-800"
            >
                <span className={`transition-transform duration-300 ${isSolutionOpen ? 'rotate-90' : 'rotate-0'}`}>▼</span>
                <span>Xem lời giải</span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isSolutionOpen ? 'max-h-screen mt-4' : 'max-h-0'}`}>
                 <div className="p-4 bg-amber-50 border-l-4 border-amber-400 text-gray-700 space-y-2">
                    {children}
                </div>
            </div>
        </div>
    );
};


const PracticeExercisesContent: React.FC = () => {
    const [openAccordion, setOpenAccordion] = useState<string | null>('material');

    const toggleAccordion = (id: string) => {
        setOpenAccordion(openAccordion === id ? null : id);
    };

    return (
        <div className="max-w-4xl mx-auto opacity-0 animate-fade-in">
             <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                    Các dạng bài tập và phương pháp
                </h1>
                <p className="mt-4 text-xl text-gray-600">
                    Áp dụng các kiến thức đã học vào giải quyết các bài toán thực tế.
                </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <AccordionItem
                    title="Bài toán Tối ưu hóa Lợi nhuận"
                    isOpen={openAccordion === 'profit'}
                    onClick={() => toggleAccordion('profit')}
                >
                    <h3 className="text-lg font-bold text-blue-700 mb-2">Mẹo làm bài:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>Xác định hàm Doanh thu R(x) = x * p(x), trong đó x là sản lượng và p(x) là giá bán.</li>
                        <li>Xác định hàm Chi phí C(x).</li>
                        <li>Lập hàm Lợi nhuận P(x) = R(x) - C(x).</li>
                        <li>Tìm đạo hàm P'(x) và giải phương trình P'(x) = 0 để tìm điểm cực trị.</li>
                        <li>Sử dụng đạo hàm cấp hai P''(x) để xác định đó là cực đại hay cực tiểu.</li>
                    </ul>

                    <h3 className="text-lg font-bold text-blue-700 mt-6 mb-2">Bài tập vận dụng:</h3>
                    <p className="text-gray-700 text-justify">
                        Một công ty sản xuất sản phẩm với hàm chi phí C(x) = 0.1x² + 20x + 1000. Nghiên cứu thị trường cho thấy hàm giá bán là p(x) = 100 - 0.2x. Tìm số lượng sản phẩm x cần sản xuất để công ty đạt lợi nhuận tối đa.
                    </p>

                    <SolutionToggle>
                        <p><strong>1. Hàm Doanh thu:</strong> R(x) = x * (100 - 0.2x) = 100x - 0.2x²</p>
                        <p><strong>2. Hàm Lợi nhuận:</strong> P(x) = R(x) - C(x) = (100x - 0.2x²) - (0.1x² + 20x + 1000) = -0.3x² + 80x - 1000</p>
                        <p><strong>3. Đạo hàm lợi nhuận:</strong> P'(x) = -0.6x + 80</p>
                        <p><strong>4. Giải P'(x) = 0:</strong> -0.6x + 80 = 0 ⇔ x ≈ 133.33. Làm tròn thành 133 sản phẩm.</p>
                        <p><strong>5. Kiểm tra đạo hàm cấp hai:</strong> P''(x) = -0.6 &lt; 0, vậy đây là điểm cực đại.</p>
                        <p><strong>Kết luận:</strong> Công ty nên sản xuất 133 sản phẩm để tối đa hóa lợi nhuận.</p>
                    </SolutionToggle>
                </AccordionItem>

                <AccordionItem
                    title="Bài toán Tối ưu hóa Sản xuất"
                    isOpen={openAccordion === 'production'}
                    onClick={() => toggleAccordion('production')}
                >
                    <h3 className="text-lg font-bold text-green-700 mb-2">Mẹo làm bài:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>Xác định các biến quyết định (ví dụ: x, y là số lượng sản phẩm).</li>
                        <li>Lập hàm mục tiêu (thường là lợi nhuận hoặc chi phí) cần tối ưu.</li>
                        <li>Xác định các bất phương trình ràng buộc dựa trên nguồn lực có hạn.</li>
                        <li>Vẽ miền khả thi và xác định tọa độ các đỉnh.</li>
                        <li>Tính giá trị hàm mục tiêu tại các đỉnh để tìm phương án tối ưu.</li>
                    </ul>

                    <h3 className="text-lg font-bold text-green-700 mt-6 mb-2">Bài tập vận dụng:</h3>
                    <p className="text-gray-700 text-justify">
                        Một xưởng sản xuất 2 loại sản phẩm I và II. Sản phẩm I lãi 50 USD, cần 1 giờ máy A và 3 giờ máy B. Sản phẩm II lãi 40 USD, cần 2 giờ máy A và 1 giờ máy B. Máy A có thể hoạt động tối đa 16 giờ, máy B tối đa 18 giờ. Cần sản xuất bao nhiêu sản phẩm mỗi loại để lãi nhất?
                    </p>

                    <SolutionToggle>
                        <p><strong>1. Mô hình hóa bài toán:</strong></p>
                        <ul className="list-none pl-4 space-y-1">
                            <li>Gọi x, y lần lượt là số sản phẩm loại I và II (x, y ≥ 0).</li>
                            <li>Hàm mục tiêu: P(x, y) = 50x + 40y → Max</li>
                            <li>Hệ ràng buộc:
                                <ul className="list-disc list-inside pl-4">
                                    <li>Máy A: x + 2y ≤ 16</li>
                                    <li>Máy B: 3x + y ≤ 18</li>
                                </ul>
                            </li>
                        </ul>
                        <p><strong>2. Tìm các đỉnh của miền khả thi:</strong></p>
                        <ul className="list-disc list-inside pl-4 space-y-1">
                            <li>Đỉnh O(0, 0).</li>
                            <li>Đỉnh A: Giao của 3x + y = 18 với trục Ox (y=0) ⇒ x = 6. Tọa độ A(6, 0).</li>
                            <li>Đỉnh C: Giao của x + 2y = 16 với trục Oy (x=0) ⇒ y = 8. Tọa độ C(0, 8).</li>
                            <li>Đỉnh B: Giao của x + 2y = 16 và 3x + y = 18. Giải hệ ta được x = 4, y = 6. Tọa độ B(4, 6).</li>
                        </ul>
                         <p><strong>3. Tính lợi nhuận tại các đỉnh:</strong></p>
                        <ul className="list-disc list-inside pl-4 space-y-1">
                            <li>P(O) = 50(0) + 40(0) = 0</li>
                            <li>P(A) = 50(6) + 40(0) = 300</li>
                            <li>P(C) = 50(0) + 40(8) = 320</li>
                            <li><strong>P(B) = 50(4) + 40(6) = 200 + 240 = 440</strong></li>
                        </ul>
                        <p><strong>Kết luận:</strong> Để đạt lợi nhuận tối đa là 440 USD, công ty cần sản xuất 4 sản phẩm loại I và 6 sản phẩm loại II.</p>
                    </SolutionToggle>
                </AccordionItem>
                
                <AccordionItem
                    title="Bài toán Tối ưu hóa Chi phí Vật liệu"
                    isOpen={openAccordion === 'material'}
                    onClick={() => toggleAccordion('material')}
                >
                    <h3 className="text-lg font-bold text-purple-700 mb-2">Mẹo làm bài:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                        <li>Xác định hàm cần tối thiểu hóa (ví dụ: diện tích bề mặt, chi phí).</li>
                        <li>Tìm phương trình ràng buộc (ví dụ: thể tích không đổi).</li>
                        <li>Sử dụng ràng buộc để biểu diễn hàm mục tiêu theo một biến duy nhất.</li>
                        <li>Tìm đạo hàm, giải phương trình đạo hàm bằng 0 để tìm điểm tới hạn.</li>
                        <li>Dùng đạo hàm cấp hai để kiểm tra đó là điểm cực tiểu.</li>
                    </ul>

                    <h3 className="text-lg font-bold text-purple-700 mt-6 mb-2">Bài tập vận dụng:</h3>
                    <p className="text-gray-700 text-justify">
                        Cần làm một chiếc hộp không nắp có đáy hình vuông với thể tích cho trước là 32 cm³. Tìm các kích thước của hộp để tốn ít vật liệu nhất (tức là diện tích bề mặt nhỏ nhất).
                    </p>

                    <SolutionToggle>
                        <p><strong>1. Thiết lập mô hình:</strong></p>
                         <ul className="list-none pl-4 space-y-1">
                            <li>Gọi x là cạnh đáy và h là chiều cao của hộp (x &gt; 0, h &gt; 0).</li>
                            <li>Hàm diện tích bề mặt (vật liệu): S = (diện tích đáy) + 4 * (diện tích mặt bên) = x² + 4xh.</li>
                            <li>Ràng buộc thể tích: V = x²h = 32.</li>
                        </ul>
                         <p><strong>2. Đưa về hàm một biến:</strong></p>
                        <p>Từ V = x²h = 32 ⇒ h = 32/x². Thay vào hàm S:</p>
                        <p>S(x) = x² + 4x(32/x²) = x² + 128/x.</p>
                        <p><strong>3. Tìm đạo hàm và điểm tới hạn:</strong></p>
                        <p>S'(x) = 2x - 128/x².</p>
                        <p>Giải S'(x) = 0 ⇔ 2x = 128/x² ⇔ 2x³ = 128 ⇔ x³ = 64 ⇔ x = 4 cm.</p>
                         <p><strong>4. Kiểm tra điểm cực tiểu:</strong></p>
                        <p>S''(x) = 2 + 256/x³. Vì x > 0, S''(x) luôn dương. Vậy x = 4 là điểm cực tiểu.</p>
                        <p><strong>Kết luận:</strong> Để chi phí vật liệu là nhỏ nhất, cạnh đáy của hộp phải là 4 cm và chiều cao h = 32/(4²) = 2 cm.</p>
                    </SolutionToggle>
                </AccordionItem>
            </div>
        </div>
    );
};

export default PracticeExercisesContent;
