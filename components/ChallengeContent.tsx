
import React, { useState } from 'react';

const challengeQuestions = [
    {
        id: 1,
        question: "Trong bài toán tối ưu hóa lợi nhuận P(x) = -0.3x² + 80x - 1000, để tìm số lượng sản phẩm x cho lợi nhuận tối đa, bước đầu tiên cần làm là gì?",
        options: [
            "Giải phương trình P(x) = 0.",
            "Tìm đạo hàm cấp hai P''(x).",
            "Tìm đạo hàm cấp một P'(x).",
            "Tính giá trị P(0)."
        ],
        correctAnswerIndex: 2,
        explanation: "Để tìm điểm cực trị (cực đại hoặc cực tiểu) của một hàm số, bước đầu tiên là tìm đạo hàm cấp một của hàm số đó và cho nó bằng 0 để tìm các điểm tới hạn."
    },
    {
        id: 2,
        question: "Một hàm số f(x) có f'(c) = 0 và f''(c) > 0. Kết luận nào sau đây là đúng về điểm x = c?",
        options: [
            "f(x) đạt cực đại tại x = c.",
            "f(x) đạt cực tiểu tại x = c.",
            "x = c là điểm uốn.",
            "Không thể kết luận."
        ],
        correctAnswerIndex: 1,
        explanation: "Theo tiêu chuẩn đạo hàm cấp hai, nếu f'(c) = 0 và f''(c) > 0, hàm số f(x) đạt giá trị cực tiểu tại điểm x = c."
    },
    {
        id: 3,
        question: "Trong quy hoạch tuyến tính, 'miền khả thi' là gì?",
        options: [
            "Tập hợp các điểm làm cho hàm mục tiêu đạt giá trị lớn nhất.",
            "Tập hợp tất cả các điểm thỏa mãn hệ bất phương trình ràng buộc.",
            "Đường thẳng biểu diễn hàm mục tiêu.",
            "Các đỉnh của đa giác được tạo bởi các ràng buộc."
        ],
        correctAnswerIndex: 1,
        explanation: "Miền khả thi (feasible region) là tập hợp tất cả các điểm (phương án) thỏa mãn đồng thời tất cả các điều kiện ràng buộc của bài toán."
    },
    {
        id: 4,
        question: "Giá trị tối ưu của hàm mục tiêu trong một bài toán quy hoạch tuyến tính (nếu có) thường được tìm thấy ở đâu?",
        options: [
            "Tại tâm của miền khả thi.",
            "Trên một cạnh bất kỳ của miền khả thi.",
            "Tại một hoặc nhiều đỉnh của miền khả thi.",
            "Bên ngoài miền khả thi."
        ],
        correctAnswerIndex: 2,
        explanation: "Một định lý cơ bản của quy hoạch tuyến tính phát biểu rằng nếu một bài toán có lời giải tối ưu, thì lời giải đó phải xảy ra tại ít nhất một trong các đỉnh của miền khả thi."
    },
    {
        id: 5,
        question: "Cho hàm chi phí C(x) = 2x² - 12x + 50. Số sản phẩm x cần sản xuất để chi phí là tối thiểu là bao nhiêu?",
        options: [
            "x = 2",
            "x = 3",
            "x = 6",
            "x = 12"
        ],
        correctAnswerIndex: 1,
        explanation: "Để tối thiểu hóa chi phí, ta tìm đạo hàm C'(x) = 4x - 12. Giải C'(x) = 0 ta được x = 3. Vì C''(x) = 4 > 0, nên x = 3 là điểm cực tiểu."
    },
    {
        id: 6,
        question: "Nếu lợi nhuận từ sản phẩm A là $10 và sản phẩm B là $15, hàm mục tiêu để tối đa hóa lợi nhuận P sẽ là gì? (x là số lượng sản phẩm A, y là số lượng sản phẩm B)",
        options: [
            "P = 10x - 15y",
            "P = 15x + 10y",
            "P = 10x + 15y",
            "P = 25(x + y)"
        ],
        correctAnswerIndex: 2,
        explanation: "Hàm mục tiêu lợi nhuận được xây dựng bằng cách lấy (lợi nhuận sản phẩm A * số lượng A) + (lợi nhuận sản phẩm B * số lượng B). Do đó, P = 10x + 15y."
    },
    {
        id: 7,
        question: "Lợi nhuận được tính bằng công thức nào sau đây?",
        options: [
            "Lợi nhuận = Doanh thu + Chi phí",
            "Lợi nhuận = Doanh thu - Chi phí",
            "Lợi nhuận = Chi phí - Doanh thu",
            "Lợi nhuận = Doanh thu / Chi phí"
        ],
        correctAnswerIndex: 1,
        explanation: "Công thức cơ bản trong kinh tế là Lợi nhuận = Tổng Doanh thu trừ đi Tổng Chi phí. Tối đa hóa lợi nhuận tức là làm cho hiệu số này lớn nhất có thể."
    },
    {
        id: 8,
        question: "Một bài toán có các ràng buộc: x ≥ 0, y ≥ 0, x + y ≤ 10 và x - y ≥ 2. Điểm nào sau đây thuộc miền khả thi?",
        options: [
            " (8, 3)",
            " (5, 2)",
            " (1, 1)",
            " (7, 4)"
        ],
        correctAnswerIndex: 1,
        explanation: "Ta kiểm tra từng điểm. Điểm (5, 2) thỏa mãn tất cả các điều kiện: 5≥0, 2≥0, 5+2=7≤10, và 5-2=3≥2. Các điểm còn lại đều vi phạm ít nhất một ràng buộc."
    },
    {
        id: 9,
        question: "Nếu P'(x) là đạo hàm của hàm lợi nhuận, và P'(100) > 0, điều này có nghĩa là gì?",
        options: [
            "Sản xuất 100 sản phẩm sẽ đạt lợi nhuận tối đa.",
            "Lợi nhuận đang trên đà giảm nếu sản xuất hơn 100 sản phẩm.",
            "Lợi nhuận đang trên đà tăng tại điểm sản xuất 100 sản phẩm.",
            "Chi phí sản xuất bằng 0 tại 100 sản phẩm."
        ],
        correctAnswerIndex: 2,
        explanation: "Đạo hàm dương (P'(x) > 0) cho biết hàm số đang đồng biến, tức là đang đi lên. Trong bối cảnh này, nó có nghĩa là nếu tăng sản lượng từ 100, lợi nhuận sẽ tiếp tục tăng."
    },
    {
        id: 10,
        question: "Một công ty cần ít nhất 20 nhân viên. Gọi x là số nhân viên nam và y là số nhân viên nữ. Ràng buộc nào sau đây là đúng?",
        options: [
            "x + y < 20",
            "x + y > 20",
            "x + y ≤ 20",
            "x + y ≥ 20"
        ],
        correctAnswerIndex: 3,
        explanation: "Cụm từ 'ít nhất 20' có nghĩa là tổng số nhân viên có thể bằng 20 hoặc lớn hơn 20. Do đó, ràng buộc đúng là x + y ≥ 20."
    },
    {
        id: 11,
        question: "Đạo hàm của hàm số f(x) = x³ - 6x² + 5 là gì?",
        options: [
            "f'(x) = 3x² - 12x",
            "f'(x) = x² - 6x",
            "f'(x) = 3x² - 12x + 5",
            "f'(x) = 3x² - 6"
        ],
        correctAnswerIndex: 0,
        explanation: "Áp dụng quy tắc đạo hàm: đạo hàm của x³ là 3x², đạo hàm của -6x² là -12x, và đạo hàm của hằng số 5 là 0. Kết hợp lại ta được f'(x) = 3x² - 12x."
    },
    {
        id: 12,
        question: "Trong bài toán tối ưu hóa sản xuất, nếu kết quả tối ưu là (x=15, y=25), điều này có nghĩa là gì?",
        options: [
            "Lợi nhuận tối đa là 15, chi phí tối thiểu là 25.",
            "Cần 15 giờ máy A và 25 giờ máy B.",
            "Cần sản xuất 15 sản phẩm loại I và 25 sản phẩm loại II.",
            "Lợi nhuận tối đa là 40."
        ],
        correctAnswerIndex: 2,
        explanation: "Trong bối cảnh bài toán tối ưu hóa sản xuất, các biến x và y thường đại diện cho số lượng của các loại sản phẩm khác nhau cần được sản xuất. Do đó, (15, 25) có nghĩa là sản xuất 15 sản phẩm loại I và 25 sản phẩm loại II."
    },
    {
        id: 13,
        question: "Một người có 100 triệu đồng để mua 2 loại cổ phiếu A và B, với giá lần lượt là 5 triệu/cổ phiếu và 10 triệu/cổ phiếu. Ràng buộc ngân sách là gì? (x là số lượng cổ phiếu A, y là số lượng B)",
        options: [
            "5x + 10y ≤ 100",
            "5x + 10y ≥ 100",
            "10x + 5y ≤ 100",
            "x + y = 100"
        ],
        correctAnswerIndex: 0,
        explanation: "Tổng chi phí mua cổ phiếu phải nhỏ hơn hoặc bằng ngân sách. Chi phí là (giá A * số lượng A) + (giá B * số lượng B), tức là 5x + 10y. Vậy ràng buộc là 5x + 10y ≤ 100."
    },
    {
        id: 14,
        question: "Để tối thiểu hóa chi phí C(x), sau khi tìm được điểm c sao cho C'(c)=0, ta cần kiểm tra điều kiện gì để chắc chắn đó là điểm cực tiểu?",
        options: [
            "C(c) = 0",
            "C''(c) < 0",
            "C''(c) > 0",
            "C''(c) = 0"
        ],
        correctAnswerIndex: 2,
        explanation: "Theo tiêu chuẩn đạo hàm cấp hai, một điểm tới hạn là điểm cực tiểu nếu đạo hàm cấp hai tại điểm đó lớn hơn 0 (C''(c) > 0), cho thấy đồ thị lõm lên."
    },
    {
        id: 15,
        question: "Một công ty muốn tối đa hóa phạm vi tiếp cận khách hàng. Hàm mục tiêu có thể là gì?",
        options: [
            "Tối thiểu hóa chi phí quảng cáo",
            "Tối đa hóa số lượng khách hàng tiếp cận được",
            "Tối đa hóa lợi nhuận",
            "Tối thiểu hóa số lượng quảng cáo"
        ],
        correctAnswerIndex: 1,
        explanation: "Hàm mục tiêu phải phản ánh trực tiếp đại lượng cần tối ưu. Nếu mục tiêu là 'tối đa hóa phạm vi tiếp cận', thì hàm mục tiêu phải là hàm biểu diễn số lượng khách hàng tiếp cận được."
    },
    {
        id: 16,
        question: "Ràng buộc 'x ≤ y' có ý nghĩa gì trong thực tế?",
        options: [
            "Số lượng sản phẩm x phải lớn hơn sản phẩm y.",
            "Chi phí sản xuất x bằng chi phí sản xuất y.",
            "Số lượng sản phẩm x phải bằng số lượng sản phẩm y.",
            "Số lượng sản phẩm x không được vượt quá số lượng sản phẩm y."
        ],
        correctAnswerIndex: 3,
        explanation: "Bất đẳng thức x ≤ y có nghĩa là giá trị của x phải nhỏ hơn hoặc bằng giá trị của y. Trong bối cảnh sản xuất, điều này có nghĩa là số lượng sản phẩm x không được sản xuất nhiều hơn số lượng sản phẩm y."
    },
    {
        id: 17,
        question: "Mỗi đỉnh của miền khả thi trong một bài toán quy hoạch tuyến tính đại diện cho điều gì?",
        options: [
            "Một phương án sản xuất không khả thi.",
            "Một điểm mà tại đó tất cả các nguồn lực đều được sử dụng hết.",
            "Một phương án sản xuất khả thi, thường là giao điểm của hai hoặc nhiều ràng buộc.",
            "Điểm có chi phí cao nhất."
        ],
        correctAnswerIndex: 2,
        explanation: "Các đỉnh (vertices) của miền khả thi là những điểm thỏa mãn các ràng buộc và thường là giao điểm của các đường thẳng ràng buộc. Chúng đại diện cho các phương án sản xuất 'cực đoan' và lời giải tối ưu luôn nằm ở một trong số các đỉnh này."
    },
    {
        id: 18,
        question: "Một công ty nhận thấy rằng doanh thu R(x) thay đổi theo chi phí quảng cáo x theo hàm R(x) = -x² + 50x + 200. Mức chi phí quảng cáo nào sẽ tối đa hóa doanh thu?",
        options: [
            "x = 20",
            "x = 25",
            "x = 50",
            "x = 100"
        ],
        correctAnswerIndex: 1,
        explanation: "Để tối đa hóa doanh thu, ta tìm đạo hàm R'(x) = -2x + 50. Giải R'(x) = 0 ta được x = 25. Vì R''(x) = -2 < 0, đây là điểm cực đại."
    },
    {
        id: 19,
        question: "Một người làm vườn có tối đa 120 mét hàng rào. Ràng buộc nào sau đây mô tả đúng chu vi của một khu vườn hình chữ nhật có chiều dài L và chiều rộng W?",
        options: [
            "L * W ≤ 120",
            "L + W ≤ 120",
            "2L + 2W = 120",
            "2L + 2W ≤ 120"
        ],
        correctAnswerIndex: 3,
        explanation: "Chu vi của hình chữ nhật là 2L + 2W. Vì người làm vườn có 'tối đa' 120 mét hàng rào, nên tổng chu vi phải nhỏ hơn hoặc bằng 120. Do đó, ràng buộc là 2L + 2W ≤ 120."
    },
    {
        id: 20,
        question: "Nếu hàm lợi nhuận P(x) có đạo hàm cấp hai P''(x) luôn âm với mọi x > 0, điều này có nghĩa là gì?",
        options: [
            "Hàm lợi nhuận luôn tăng.",
            "Hàm lợi nhuận là một đường thẳng.",
            "Đồ thị hàm lợi nhuận lõm xuống (concave down), cho thấy có một điểm lợi nhuận tối đa.",
            "Không có điểm lợi nhuận tối đa."
        ],
        correctAnswerIndex: 2,
        explanation: "Đạo hàm cấp hai âm (P''(x) < 0) cho biết đồ thị của hàm số lõm xuống. Điều này ngụ ý rằng có một điểm cực đại (lợi nhuận tối đa), sau đó lợi nhuận sẽ giảm dần."
    },
    {
        id: 21,
        question: "Một công ty có hàm tổng chi phí là C(x) = x² + 100x + 400. Hàm chi phí trung bình A(x) = C(x)/x. Cần sản xuất bao nhiêu sản phẩm x để chi phí trung bình là nhỏ nhất?",
        options: [
            "x = 10",
            "x = 20",
            "x = 50",
            "x = 100"
        ],
        correctAnswerIndex: 1,
        explanation: "Hàm chi phí trung bình A(x) = (x² + 100x + 400)/x = x + 100 + 400/x. Tìm đạo hàm A'(x) = 1 - 400/x². Giải A'(x)=0 ta được x²=400, suy ra x=20. Vì A''(x) = 800/x³ > 0 với x>0, đây là điểm cực tiểu."
    },
    {
        id: 22,
        question: "Một người nông dân có 10 hecta đất để trồng ngô và lúa mì. Chi phí trồng ngô là 2 triệu/hecta, lúa mì là 1 triệu/hecta. Tổng ngân sách là 18 triệu. Ràng buộc nào sau đây là KHÔNG đúng? (x: hecta ngô, y: hecta lúa mì)",
        options: [
            "x + y ≤ 10",
            "2x + y ≤ 18",
            "x ≥ 0",
            "y ≤ 0"
        ],
        correctAnswerIndex: 3,
        explanation: "Các ràng buộc phải là: tổng diện tích x + y ≤ 10, tổng chi phí 2x + y ≤ 18, và diện tích không thể âm, tức là x ≥ 0 và y ≥ 0. Do đó, ràng buộc y ≤ 0 là sai."
    },
    {
        id: 23,
        question: "Nếu f'(a) = 0 và f''(a) không xác định, ta có thể kết luận gì về điểm x=a?",
        options: [
            "x=a là cực đại.",
            "x=a là cực tiểu.",
            "Tiêu chuẩn đạo hàm cấp hai không áp dụng được.",
            "x=a không phải điểm tới hạn."
        ],
        correctAnswerIndex: 2,
        explanation: "Tiêu chuẩn đạo hàm cấp hai chỉ áp dụng được khi f''(a) có giá trị (dương hoặc âm). Nếu f''(a) không xác định (hoặc bằng 0), ta không thể sử dụng tiêu chuẩn này để kết luận về cực trị và phải dùng phương pháp khác như lập bảng biến thiên."
    },
    {
        id: 24,
        question: "Trong bài toán sản xuất, ràng buộc '3x + 5y ≤ 150' có thể có ý nghĩa gì?",
        options: [
            "Lợi nhuận tối đa là 150.",
            "Tổng số sản phẩm không vượt quá 150.",
            "Tổng thời gian máy móc sử dụng không vượt quá 150 giờ.",
            "Chi phí tối thiểu là 150."
        ],
        correctAnswerIndex: 2,
        explanation: "Đây là một ràng buộc về nguồn lực. Ví dụ, nếu sản phẩm x cần 3 giờ và sản phẩm y cần 5 giờ của một loại máy, và tổng thời gian máy có sẵn là 150 giờ, thì đây là một ràng buộc hợp lý."
    },
    {
        id: 25,
        question: "Nếu lời giải tối ưu của một bài toán Quy hoạch tuyến tính nằm trên một cạnh (chứ không phải một đỉnh) của miền khả thi, điều này có nghĩa là gì?",
        options: [
            "Bài toán không có lời giải.",
            "Có vô số lời giải tối ưu.",
            "Đã có lỗi trong tính toán.",
            "Miền khả thi không bị chặn."
        ],
        correctAnswerIndex: 1,
        explanation: "Khi đường thẳng biểu diễn hàm mục tiêu song song với một cạnh của miền khả thi, tất cả các điểm trên cạnh đó đều cho cùng một giá trị tối ưu. Do đó, bài toán có vô số lời giải."
    },
    {
        id: 26,
        question: "Đạo hàm của hàm số f(x) = 5/x là gì?",
        options: [
            "f'(x) = 5",
            "f'(x) = -5/x²",
            "f'(x) = 5x",
            "f'(x) = -5"
        ],
        correctAnswerIndex: 1,
        explanation: "Ta có thể viết lại f(x) = 5x⁻¹. Áp dụng quy tắc đạo hàm lũy thừa, ta được f'(x) = 5 * (-1) * x⁻² = -5/x²."
    },
    {
        id: 27,
        question: "Một công ty sản xuất sản phẩm x và y. Ràng buộc 'x ≥ 2y' có nghĩa là gì?",
        options: [
            "Số lượng sản phẩm x phải bằng một nửa sản phẩm y.",
            "Công ty phải sản xuất ít nhất 2 sản phẩm y.",
            "Số lượng sản phẩm x phải ít nhất gấp đôi số lượng sản phẩm y.",
            "Số lượng sản phẩm y phải ít nhất gấp đôi số lượng sản phẩm x."
        ],
        correctAnswerIndex: 2,
        explanation: "Bất đẳng thức 'x ≥ 2y' có nghĩa là giá trị của x phải lớn hơn hoặc bằng hai lần giá trị của y. Trong bối cảnh sản xuất, điều này có nghĩa là số lượng sản phẩm x sản xuất ra phải ít nhất là gấp đôi số lượng sản phẩm y."
    },
    {
        id: 28,
        question: "Điều kiện nào sau đây đảm bảo một hàm số P(x) có đồ thị lõm lên (concave up)?",
        options: [
            "P'(x) > 0",
            "P'(x) < 0",
            "P''(x) > 0",
            "P''(x) < 0"
        ],
        correctAnswerIndex: 2,
        explanation: "Tính lồi/lõm của đồ thị hàm số được xác định bởi dấu của đạo hàm cấp hai. Nếu P''(x) > 0 trên một khoảng, đồ thị của P(x) sẽ lõm lên (cong lên) trên khoảng đó."
    },
    {
        id: 29,
        question: "Trong một bài toán quy hoạch tuyến tính về sản xuất, nếu kết quả tối ưu x = 10.6 (số sản phẩm), ta nên xử lý thế nào để có phương án khả thi thực tế?",
        options: [
            "Làm tròn lên 11.",
            "Làm tròn xuống 10.",
            "Giữ nguyên 10.6.",
            "Kiểm tra các điểm nguyên lân cận (10 và 11) trong miền khả thi."
        ],
        correctAnswerIndex: 3,
        explanation: "Trong sản xuất thực tế, số lượng sản phẩm thường phải là số nguyên. Việc chỉ làm tròn đơn thuần có thể vi phạm ràng buộc hoặc không tối ưu. Cách tốt nhất là kiểm tra các điểm nguyên lân cận nằm trong miền khả thi để tìm ra phương án tốt nhất."
    },
    {
        id: 30,
        question: "Đạo hàm của hàm quãng đường s(t) theo thời gian t đại diện cho đại lượng vật lý nào?",
        options: [
            "Gia tốc",
            "Vận tốc",
            "Quãng đường tổng cộng",
            "Lực"
        ],
        correctAnswerIndex: 1,
        explanation: "Đạo hàm bậc nhất của hàm quãng đường theo thời gian, s'(t), chính là vận tốc tức thời v(t) của vật tại thời điểm đó."
    },
    {
        id: 31,
        question: "Phương trình 2x + 3y = 12 biểu diễn hình học là gì trong mặt phẳng tọa độ Oxy?",
        options: [
            "Một đường cong parabol",
            "Một đường tròn",
            "Một đường thẳng",
            "Một miền mặt phẳng"
        ],
        correctAnswerIndex: 2,
        explanation: "Phương trình bậc nhất hai ẩn dạng ax + by = c luôn biểu diễn một đường thẳng trong mặt phẳng tọa độ."
    },
    {
        id: 32,
        question: "Nếu f'(x) < 0 trên khoảng (a, b), thì hàm số f(x) có tính chất gì trên khoảng đó?",
        options: [
            "Đồng biến (tăng)",
            "Nghịch biến (giảm)",
            "Không đổi",
            "Lõm lên"
        ],
        correctAnswerIndex: 1,
        explanation: "Nếu đạo hàm bậc nhất âm trên một khoảng, điều đó có nghĩa là giá trị của hàm số đang giảm dần khi x tăng, tức là hàm số nghịch biến trên khoảng đó."
    },
    {
        id: 33,
        question: "Đạo hàm của hàm chi phí C(x), ký hiệu là C'(x), được gọi là gì trong kinh tế học?",
        options: [
            "Chi phí trung bình",
            "Chi phí biên",
            "Lợi nhuận biên",
            "Tổng chi phí"
        ],
        correctAnswerIndex: 1,
        explanation: "C'(x) được gọi là Chi phí biên (Marginal Cost). Nó biểu thị chi phí ước tính để sản xuất thêm một đơn vị sản phẩm tại mức sản lượng x."
    },
    {
        id: 34,
        question: "Trong quy hoạch tuyến tính, nếu miền khả thi không bị chặn (unbounded), điều gì có thể xảy ra?",
        options: [
            "Bài toán chắc chắn không có lời giải tối ưu.",
            "Bài toán luôn có lời giải tối ưu.",
            "Bài toán có thể không có giá trị lớn nhất hoặc nhỏ nhất.",
            "Miền khả thi không có đỉnh."
        ],
        correctAnswerIndex: 2,
        explanation: "Khi miền khả thi mở rộng vô hạn về một hướng, hàm mục tiêu có thể tăng hoặc giảm mãi mãi theo hướng đó, dẫn đến việc không tồn tại giá trị tối ưu (lớn nhất hoặc nhỏ nhất)."
    },
    {
        id: 35,
        question: "Để tìm gia tốc tức thời a(t) từ hàm vận tốc v(t), ta làm thế nào?",
        options: [
            "Tính tích phân của v(t).",
            "Tính đạo hàm của v(t).",
            "Chia v(t) cho t.",
            "Nhân v(t) với t."
        ],
        correctAnswerIndex: 1,
        explanation: "Gia tốc là tốc độ thay đổi của vận tốc theo thời gian. Do đó, a(t) = v'(t)."
    },
    {
        id: 36,
        question: "Khi tìm giá trị lớn nhất/nhỏ nhất của hàm số f(x) trên đoạn [a, b], ta cần kiểm tra những điểm nào?",
        options: [
            "Chỉ các điểm mà f'(x) = 0.",
            "Chỉ hai đầu mút a và b.",
            "Các điểm tới hạn (nơi f'(x)=0 hoặc không xác định) VÀ hai đầu mút a, b.",
            "Bất kỳ điểm nào trong khoảng (a, b)."
        ],
        correctAnswerIndex: 2,
        explanation: "Giá trị lớn nhất/nhỏ nhất tuyệt đối trên một đoạn đóng có thể xảy ra tại các điểm cực trị địa phương (điểm tới hạn) hoặc tại các biên (đầu mút) của đoạn đó."
    },
    {
        id: 37,
        question: "Nếu f'(x) đổi dấu từ dương sang âm khi đi qua điểm x = c, thì x = c là điểm gì?",
        options: [
            "Điểm cực tiểu địa phương.",
            "Điểm cực đại địa phương.",
            "Điểm uốn.",
            "Điểm gián đoạn."
        ],
        correctAnswerIndex: 1,
        explanation: "Khi đạo hàm đổi dấu từ dương (hàm số tăng) sang âm (hàm số giảm), đồ thị tạo thành một đỉnh núi, tức là điểm cực đại địa phương."
    },
    {
        id: 38,
        question: "Trong quy hoạch tuyến tính, một ràng buộc được gọi là 'dư thừa' (redundant) khi nào?",
        options: [
            "Khi nó không chứa biến x hoặc y.",
            "Khi việc loại bỏ nó không làm thay đổi miền khả thi.",
            "Khi nó song song với hàm mục tiêu.",
            "Khi nó không đi qua gốc tọa độ."
        ],
        correctAnswerIndex: 1,
        explanation: "Ràng buộc dư thừa là ràng buộc mà sự tồn tại của nó không ảnh hưởng đến hình dạng của miền khả thi (thường do các ràng buộc khác đã chặt chẽ hơn)."
    },
    {
        id: 39,
        question: "Hàm doanh thu được cho bởi R(x) = x(100 - x). Giá trị x nào sẽ mang lại doanh thu lớn nhất?",
        options: [
            "x = 100",
            "x = 0",
            "x = 50",
            "x = 25"
        ],
        correctAnswerIndex: 2,
        explanation: "Ta có R(x) = 100x - x². R'(x) = 100 - 2x. Cho R'(x) = 0 ⇒ 2x = 100 ⇒ x = 50. Vì R''(x) = -2 < 0, nên x = 50 là điểm cực đại."
    },
    {
        id: 40,
        question: "Trong hàm chi phí tuyến tính C(x) = mx + b, hằng số b thường đại diện cho điều gì?",
        options: [
            "Chi phí biến đổi mỗi đơn vị.",
            "Tổng doanh thu.",
            "Chi phí cố định (vốn ban đầu).",
            "Lợi nhuận biên."
        ],
        correctAnswerIndex: 2,
        explanation: "Trong hàm chi phí C(x) = mx + b, b là chi phí khi x = 0 (không sản xuất gì), do đó nó đại diện cho chi phí cố định (như tiền thuê nhà, máy móc) không phụ thuộc vào sản lượng."
    },
    {
        id: 41,
        question: "Lợi nhuận biên (Marginal Profit) được định nghĩa là đạo hàm của hàm lợi nhuận P(x). Nếu tại mức sản lượng x = 100, ta có P'(100) = -50, điều này có ý nghĩa gì?",
        options: [
            "Lợi nhuận đang tăng.",
            "Lợi nhuận đang giảm, công ty nên cân nhắc giảm sản lượng.",
            "Lợi nhuận đạt cực đại.",
            "Công ty đang lỗ 50 đơn vị tiền tệ."
        ],
        correctAnswerIndex: 1,
        explanation: "Đạo hàm âm (P'(x) < 0) có nghĩa là hàm lợi nhuận đang nghịch biến (giảm). Tức là nếu sản xuất thêm sản phẩm thứ 101, lợi nhuận sẽ giảm đi. Do đó, nên giảm sản lượng để quay về điểm tối ưu."
    },
    {
        id: 42,
        question: "Trong mặt phẳng tọa độ, tập hợp các điểm thỏa mãn bất phương trình x + y ≤ 4 là gì?",
        options: [
            "Chỉ là đường thẳng x + y = 4.",
            "Nửa mặt phẳng bờ là đường thẳng x + y = 4 chứa gốc tọa độ O(0,0).",
            "Nửa mặt phẳng bờ là đường thẳng x + y = 4 không chứa gốc tọa độ O(0,0).",
            "Miền tam giác giới hạn bởi các trục tọa độ."
        ],
        correctAnswerIndex: 1,
        explanation: "Để xác định miền nghiệm, ta chọn điểm thử O(0,0). Thay vào bất phương trình: 0 + 0 = 0 ≤ 4 (Đúng). Vậy miền nghiệm là nửa mặt phẳng chứa gốc tọa độ O."
    },
    {
        id: 43,
        question: "Một vật chuyển động với phương trình quãng đường s(t) = t³ - 3t² + 2 (m). Gia tốc của vật tại thời điểm t = 3s là bao nhiêu?",
        options: [
            "9 m/s²",
            "12 m/s²",
            "18 m/s²",
            "27 m/s²"
        ],
        correctAnswerIndex: 1,
        explanation: "Vận tốc v(t) = s'(t) = 3t² - 6t. Gia tốc a(t) = v'(t) = 6t - 6. Tại t = 3, a(3) = 6(3) - 6 = 12 m/s²."
    },
    {
        id: 44,
        question: "Để thiết kế một chiếc lon hình trụ có thể tích V không đổi với diện tích toàn phần nhỏ nhất, mối quan hệ giữa chiều cao h và bán kính đáy r phải là gì?",
        options: [
            "h = r",
            "h = 2r (Chiều cao bằng đường kính đáy)",
            "h = 3r",
            "r = 2h"
        ],
        correctAnswerIndex: 1,
        explanation: "Giải bài toán tối ưu hóa diện tích S = 2πr² + 2πrh với V = πr²h cố định, ta thu được kết quả tối ưu khi h = 2r, tức là chiều cao bằng đường kính đáy (hình trụ vuông)."
    },
    {
        id: 45,
        question: "Điểm uốn (inflection point) của đồ thị hàm số là điểm mà tại đó...",
        options: [
            "Đồ thị đổi chiều từ tăng sang giảm.",
            "Đạo hàm cấp một bằng 0.",
            "Đồ thị thay đổi tính lồi/lõm.",
            "Hàm số không xác định."
        ],
        correctAnswerIndex: 2,
        explanation: "Điểm uốn là điểm trên đường cong mà tại đó đường cong thay đổi từ lồi (concave up) sang lõm (concave down) hoặc ngược lại. Tại đây đạo hàm cấp hai đổi dấu."
    },
    {
        id: 46,
        question: "Trong phương pháp hình học giải quy hoạch tuyến tính, các đường thẳng biểu diễn giá trị của hàm mục tiêu P = ax + by = k (với k thay đổi) có tính chất gì?",
        options: [
            "Chúng cắt nhau tại gốc tọa độ.",
            "Chúng song song với nhau.",
            "Chúng vuông góc với nhau.",
            "Chúng trùng nhau."
        ],
        correctAnswerIndex: 1,
        explanation: "Khi giá trị k thay đổi, đường thẳng ax + by = k sẽ tịnh tiến trong mặt phẳng nhưng vẫn giữ nguyên hệ số góc (-a/b), do đó chúng song song với nhau."
    },
    {
        id: 47,
        question: "Một vật chuyển động với vận tốc v(t) = -t² + 4t + 10 (m/s). Tại thời điểm nào vật đạt vận tốc lớn nhất?",
        options: [
            "t = 2s",
            "t = 4s",
            "t = 0s",
            "t = 10s"
        ],
        correctAnswerIndex: 0,
        explanation: "Để tìm vận tốc lớn nhất, ta tìm cực đại của hàm v(t). v'(t) = -2t + 4. Cho v'(t) = 0 ⇒ t = 2. Vì v''(t) = -2 < 0, nên t = 2 là điểm cực đại."
    },
    {
        id: 48,
        question: "Trong quy hoạch tuyến tính, một ràng buộc được gọi là 'ràng buộc chặt' (binding constraint) tại điểm tối ưu nếu...",
        options: [
            "Nó không đi qua điểm tối ưu.",
            "Dấu bằng (=) xảy ra trong phương trình ràng buộc tại điểm tối ưu.",
            "Nó là ràng buộc dư thừa.",
            "Nó song song với hàm mục tiêu."
        ],
        correctAnswerIndex: 1,
        explanation: "Ràng buộc chặt là ràng buộc mà tại phương án tối ưu, vế trái bằng vế phải. Điều này có nghĩa là nguồn lực tương ứng với ràng buộc đó đã được sử dụng hết."
    },
    {
        id: 49,
        question: "Trong quy hoạch tuyến tính, nếu một ràng buộc nguồn lực được nới lỏng (ví dụ: có thêm nguyên liệu), giá trị tối ưu của hàm mục tiêu (lợi nhuận) sẽ thay đổi thế nào?",
        options: [
            "Chắc chắn giảm đi.",
            "Thường sẽ tăng lên hoặc giữ nguyên.",
            "Không bao giờ thay đổi.",
            "Trở về 0."
        ],
        correctAnswerIndex: 1,
        explanation: "Khi nới lỏng một ràng buộc (đặc biệt là ràng buộc chặt), miền khả thi được mở rộng, cho phép tìm được các phương án tốt hơn hoặc ít nhất là bằng phương án cũ, do đó lợi nhuận thường tăng hoặc giữ nguyên."
    },
    {
        id: 50,
        question: "Nếu hàm lợi nhuận biên P'(x) > 0 tại mức sản lượng hiện tại, doanh nghiệp nên làm gì để tăng lợi nhuận?",
        options: [
            "Giảm sản lượng.",
            "Giữ nguyên sản lượng.",
            "Tăng sản lượng.",
            "Ngừng sản xuất."
        ],
        correctAnswerIndex: 2,
        explanation: "Lợi nhuận biên dương nghĩa là tốc độ thay đổi của lợi nhuận đang dương, tức là nếu sản xuất thêm một đơn vị sản phẩm nữa, tổng lợi nhuận sẽ tăng lên."
    },
    {
        id: 51,
        question: "Hệ số góc của tiếp tuyến tại một điểm trên đồ thị hàm chi phí C(x) biểu diễn đại lượng nào?",
        options: [
            "Chi phí cố định.",
            "Chi phí trung bình.",
            "Chi phí biên (Marginal Cost).",
            "Lợi nhuận biên."
        ],
        correctAnswerIndex: 2,
        explanation: "Về mặt hình học, đạo hàm tại một điểm chính là hệ số góc của tiếp tuyến tại điểm đó. Trong kinh tế, đạo hàm của hàm chi phí C'(x) chính là Chi phí biên."
    },
    {
        id: 52,
        question: "Tìm giá trị lớn nhất của hàm mục tiêu P = 2x + 3y với ràng buộc x + y ≤ 4, x ≥ 0, y ≥ 0.",
        options: [
            "8",
            "12",
            "10",
            "6"
        ],
        correctAnswerIndex: 1,
        explanation: "Các đỉnh của miền khả thi là (0,0), (4,0), và (0,4). Tính P: P(0,0)=0; P(4,0)=8; P(0,4)=12. Vậy giá trị lớn nhất là 12."
    }
];

const CheckCircleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const XCircleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


const ChallengeContent: React.FC = () => {
    const totalQuestions = 52;
    const availableQuestions = challengeQuestions.length;
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
    const [answers, setAnswers] = useState<{[key: number]: {selected: number | null, correct: boolean | null}}>({});

    const handleSelectQuestion = (qIndex: number) => {
        if (qIndex < availableQuestions) {
            setCurrentQuestionIndex(qIndex);
        } else {
            alert(`Câu hỏi này chưa được tạo. Vui lòng chọn từ 1 đến ${availableQuestions}.`);
        }
    };

    const handleSelectOption = (optionIndex: number) => {
        if (currentQuestionIndex === null) return;
        if (answers[currentQuestionIndex]?.correct != null) return;

        setAnswers(prev => ({
            ...prev,
            [currentQuestionIndex]: { selected: optionIndex, correct: null }
        }));
    };
    
    const handleCheckAnswer = () => {
        if (currentQuestionIndex === null || answers[currentQuestionIndex]?.selected == null) return;

        const question = challengeQuestions[currentQuestionIndex];
        const selectedAnswer = answers[currentQuestionIndex].selected;
        const isCorrect = selectedAnswer === question.correctAnswerIndex;
        
        setAnswers(prev => ({
            ...prev,
            [currentQuestionIndex]: { ...prev[currentQuestionIndex], correct: isCorrect }
        }));
    };
    
    const handleNextQuestion = () => {
        if (currentQuestionIndex === null) return;
        const nextIndex = currentQuestionIndex + 1;
        if (nextIndex < availableQuestions) {
            setCurrentQuestionIndex(nextIndex);
        } else {
            setCurrentQuestionIndex(null); // Back to list if it's the last question
        }
    }


    if (currentQuestionIndex !== null) {
        const question = challengeQuestions[currentQuestionIndex];
        const answerState = answers[currentQuestionIndex];
        const isAnswered = answerState && answerState.correct !== null;

        return (
             <div className="max-w-4xl mx-auto opacity-0 animate-fade-in">
                 <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
                    <h2 className="text-xl font-bold text-gray-500 mb-2">Câu hỏi {question.id}</h2>
                    <p className="text-2xl font-semibold text-gray-800 leading-relaxed mb-8">{question.question}</p>

                    <div className="space-y-4">
                        {question.options.map((option, index) => {
                            const isSelected = answerState?.selected === index;
                            let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-all duration-200 text-lg ';
                            if (isAnswered) {
                                if (index === question.correctAnswerIndex) {
                                    buttonClass += 'bg-green-100 border-green-400 text-green-800 font-bold';
                                } else if (isSelected && !answerState.correct) {
                                     buttonClass += 'bg-red-100 border-red-400 text-red-800';
                                } else {
                                     buttonClass += 'bg-gray-100 border-gray-200 text-gray-500';
                                }
                            } else {
                                if (isSelected) {
                                    buttonClass += 'bg-blue-100 border-blue-500 ring-2 ring-blue-300';
                                } else {
                                     buttonClass += 'bg-gray-50 border-gray-200 hover:bg-blue-50 hover:border-blue-400';
                                }
                            }

                            return (
                                <button key={index} onClick={() => handleSelectOption(index)} className={buttonClass} disabled={isAnswered}>
                                    {option}
                                </button>
                            );
                        })}
                    </div>

                    {isAnswered && (
                        <div className={`mt-6 p-4 rounded-lg animate-fade-in-up ${answerState.correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                            <div className="flex items-center">
                                {answerState.correct ? <CheckCircleIcon className="w-8 h-8 text-green-500 mr-3" /> : <XCircleIcon className="w-8 h-8 text-red-500 mr-3" />}
                                <div>
                                    <h3 className={`text-xl font-bold ${answerState.correct ? 'text-green-800' : 'text-red-800'}`}>
                                        {answerState.correct ? 'Chính xác!' : 'Chưa đúng!'}
                                    </h3>
                                    <p className="mt-2 text-gray-700">{question.explanation}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 flex justify-between items-center">
                         <button onClick={() => setCurrentQuestionIndex(null)} className="font-semibold text-gray-600 hover:text-blue-600">
                            ‹ Quay lại danh sách
                        </button>
                        {!isAnswered ? (
                            <button onClick={handleCheckAnswer} className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors shadow-md disabled:bg-gray-300" disabled={answerState?.selected == null}>
                                Kiểm tra
                            </button>
                        ) : (
                             <button onClick={handleNextQuestion} className="bg-green-600 text-white font-bold py-3 px-8 rounded-full hover:bg-green-700 transition-colors shadow-md">
                                {currentQuestionIndex < availableQuestions - 1 ? 'Câu tiếp theo ›' : 'Hoàn thành'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto opacity-0 animate-fade-in">
            <div className="text-center mb-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                <h1 className="text-4xl md-text-5xl font-extrabold text-gray-900 leading-tight">
                    Vùng Thử Thách
                </h1>
                <p className="mt-4 text-xl text-gray-600">
                    Đã đến lúc kiểm tra kiến thức của bạn. Hãy chọn một câu hỏi để bắt đầu!
                </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
                    Danh sách câu hỏi
                </h2>

                <div className="grid grid-cols-5 sm:grid-cols-10 gap-4">
                    {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((number) => {
                        const qIndex = number - 1;
                        const answerState = answers[qIndex];
                        let statusClass = 'bg-gray-100 hover:bg-blue-100 hover:text-blue-600';
                        if (answerState?.correct === true) {
                            statusClass = 'bg-green-500 text-white font-bold';
                        } else if (answerState?.correct === false) {
                            statusClass = 'bg-red-500 text-white font-bold';
                        }
                        
                        return (
                        <button
                            key={number}
                            onClick={() => handleSelectQuestion(qIndex)}
                            className={`flex items-center justify-center p-4 h-16 w-full rounded-lg text-gray-700 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${statusClass}`}
                            aria-label={`Câu hỏi số ${number}`}
                        >
                            {number}
                        </button>
                    )}
                    )}
                </div>

                <p className="text-center text-gray-500 mt-8">
                    Hiện có {availableQuestions} câu hỏi có thể làm trên tổng số {totalQuestions} câu hỏi.
                </p>
            </div>
        </div>
    );
};

export default ChallengeContent;
