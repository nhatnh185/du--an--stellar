# AnchorRemit v7 — Global USDC Escrow & Stellar Testnet DApp

## Tính năng nổi bật
1. **Cổng Đăng nhập / Đăng ký chuẩn Web App (`Auth Gateway`):**
   - Yêu cầu người dùng đăng nhập hoặc tạo tài khoản mới trước khi truy cập không gian làm việc.
   - Khi đăng ký tài khoản mới, hệ thống tự động tạo cặp khóa **Stellar Testnet** thật và gọi **Friendbot** cấp `10,000 XLM` thử nghiệm.
2. **Tích hợp Stellar SDK, Freighter & Horizon Testnet API:**
   - Kết nối ví **Freighter** hoặc sử dụng ví Testnet tích hợp sẵn.
   - Thiết lập **Trustline USDC Testnet** (`Operation.changeTrust`).
   - Chuyển khoản on-chain thật (`Operation.payment`) giữa các ví Stellar Testnet và tra cứu trực tiếp trên **Stellar Expert Explorer**.
3. **Smart Contract Soroban (`contracts/escrow_penalty/src/lib.rs`):**
   - Ký quỹ USDC, tự động giải ngân khấu trừ phí dịch vụ `2%`, và xử lý tranh chấp với phí khởi tạo khiếu nại `0.5%`.

## Hướng dẫn đưa lên Link Online miễn phí (Render.com / Vercel / GitHub Pages)
- Đẩy thư mục dự án lên GitHub.
- Trên **Render.com**: chọn **New → Static Site**, kết nối repo và đặt **Publish Directory** là `frontend` (hoặc dùng sẵn file `render.yaml` đi kèm).
- Ngay khi deploy xong, bạn sẽ nhận được đường link công khai `https://...onrender.com` để gửi cho mọi người mở và giao dịch trực tiếp trên Stellar Testnet.


## Bổ sung Dual-Wallet Bridge và tiêu đề theo vai trò

Bản cập nhật bổ sung mà không thay thế bố cục hiện tại:

- Kết nối ví Stellar ngoài bằng Varial/Freighter API tương thích.
- Liên kết Public Key `G...` ở chế độ chỉ xem; địa chỉ này có thể nhận USDC nhưng không thể tự ký giao dịch gửi đi.
- Sử dụng trực tiếp ví Stellar bên ngoài để xem số dư và ký giao dịch USDC Testnet; không còn tạo ví nội bộ trong phần Dual-Wallet Bridge.
- Hiển thị địa chỉ, số dư USDC và liên kết tra cứu giao dịch trên Stellar Expert Testnet.
- Tiêu đề tab tự cập nhật theo vai trò: Client, Freelancer hoặc Arbitrator.
- Bộ chuyển vai trò là chế độ demo dùng các tài khoản đã đăng ký trong Local Storage; không phải hệ thống phân quyền bảo mật cho môi trường production.

### Lưu ý an toàn

Tính năng này chỉ cấu hình cho Stellar Testnet. Không có ví nội bộ Web trong cầu nối. Public Key chỉ dùng để nhận diện/xem số dư, không có quyền ký. Cần kết nối tiện ích Varial/Freighter để ký giao dịch; ví cần có trustline USDC và đủ XLM Testnet để trả phí mạng.


## Cập nhật: số dư on-chain và ký quỹ USDC trên Stellar Testnet

- Header và trang Ví USDC hiển thị số dư USDC đọc trực tiếp từ Horizon cho ví đang kết nối; không dùng số dư Local Storage để quyết định đủ tiền ký quỹ.
- Trước khi tạo hợp đồng, ứng dụng kiểm tra ví nguồn có Trustline USDC, số dư on-chain đủ, tài khoản Escrow đã kích hoạt và có Trustline USDC.
- Người dùng phải cấu hình địa chỉ nhận ký quỹ Stellar Testnet (Public Key G...) trong trang Ví USDC.
- Khi xác nhận hợp đồng, ứng dụng tạo giao dịch USDC `payment`, thêm mã hợp đồng vào memo, yêu cầu Varial/Freighter ký giao dịch rồi gửi lên Horizon. Chỉ sau khi giao dịch được xác nhận mới tạo bản ghi hợp đồng ở giao diện.
- Sau giao dịch, ứng dụng đọc lại số dư on-chain và cập nhật header.

**Giới hạn quan trọng:** luồng này chuyển USDC Testnet tới một tài khoản Stellar G... được cấu hình làm ví ký quỹ. Đây chưa phải thao tác gọi Soroban Contract và không phải hợp đồng escrow có logic tự động khóa/giải ngân. Một Soroban contract có địa chỉ C... không thể nhận `payment` Stellar kiểu tài khoản G...; để dùng contract escrow thật cần triển khai contract Soroban có token client, gọi contract qua Soroban RPC, và cập nhật các hàm giải ngân/phân xử để chuyển USDC. Không dùng Testnet này với tài sản Mainnet.


## Bản cập nhật: bỏ ví nội bộ Web

- Đã xóa riêng thẻ tạo ví nội bộ, nút Friendbot, số dư ví nội bộ và luồng chuyển USDC hai chiều giữa ví ngoài/ví nội bộ.
- Cầu nối hiện chỉ hiển thị ví Stellar ngoài, địa chỉ, số dư USDC và thao tác làm mới.
- Luồng ký quỹ hợp đồng chỉ chấp nhận ví Varial/Freighter đang kết nối và yêu cầu xác nhận giao dịch trực tiếp trong tiện ích.
- Các phần còn lại của giao diện, menu, trang, CSS, ví ngân hàng, hợp đồng và xử lý vai trò được giữ nguyên.
