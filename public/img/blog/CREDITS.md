# Nguồn ảnh bìa và ảnh minh họa bài viết

Ảnh miễn phí từ [Pexels](https://www.pexels.com) theo [Pexels License](https://www.pexels.com/license/) (dùng thương mại, không bắt buộc ghi nguồn, không được bán lại nguyên bản). Bìa 4K do `scripts/covers/build.js` dựng từ các ảnh này (cắt khung, phủ tấm tím, thêm tiêu đề).
Ảnh chỉ để minh họa, không phải ảnh ao nuôi hay sản phẩm của Thủy Sản Tím.

| Mã ảnh Pexels | Nội dung | Trang ảnh |
|---|---|---|
| 5786581 | Ao nuôi từ trên cao | https://www.pexels.com/photo/5786581/ |
| 5795822 | Ao nuôi có quạt nước, nhìn từ trên | https://www.pexels.com/photo/5795822/ |
| 5806533 | Các ao nuôi, nhìn từ trên | https://www.pexels.com/photo/5806533/ |
| 12220818 | Bờ ao nuôi tôm | https://www.pexels.com/photo/12220818/ |
| 6872324 | Khu nuôi thủy sản ven biển | https://www.pexels.com/photo/6872324/ |
| 16521533 | Tôm thẻ trong tay | https://www.pexels.com/photo/16521533/ |
| 11784965 | Tôm nhỏ trong tay | https://www.pexels.com/photo/11784965/ |
| 5273798 | Tôm tươi | https://www.pexels.com/photo/5273798/ |
| 8351657 | Tôm trong khay nước | https://www.pexels.com/photo/8351657/ |
| 38409888 | Ống đong thí nghiệm | https://www.pexels.com/photo/38409888/ |
| 36515391 | Rót dung dịch vào cốc | https://www.pexels.com/photo/36515391/ |
| 38093935 | Ống nghiệm | https://www.pexels.com/photo/38093935/ |
| 39926423 | Pipet và cốc thí nghiệm | https://www.pexels.com/photo/39926423/ |
| 7722793 | Ống nghiệm trên giá | https://www.pexels.com/photo/7722793/ |
| 6872322 | Khu nuôi thủy sản (Việt Nam) | https://www.pexels.com/photo/6872322/ |
| 4220575 | Khu nuôi từ trên cao | https://www.pexels.com/photo/4220575/ |
| 9210283 | Kênh nước nhìn từ trên cao | https://www.pexels.com/photo/9210283/ |
| 7722652 | Bình thí nghiệm | https://www.pexels.com/photo/7722652/ |
| 32230041 | Tôm thu tại ao | https://www.pexels.com/photo/32230041/ |

## Ảnh AI (bài viết từ 25/11/2026)

Ảnh nền bìa và ảnh minh họa trong bài của 10 bài dưới đây **không phải ảnh Pexels**: là ảnh do AI tạo bằng ComfyUI (mô hình Z-Image Turbo), không chụp ao nuôi, trại hay sản phẩm thật của Thủy Sản Tím. Prompt lưu ở `cache/blog4k/tim.json` (máy biên soạn); ảnh gốc PNG 3840×2373, `scripts/covers/build.js --ai` dựng bìa 4K và ảnh minh họa `photos/ai/<slug>-a1.webp`, `-a2.webp`. Chú thích ảnh trong bài ghi "(ảnh minh họa AI)".

| Bài viết | Ảnh bìa | Ảnh trong bài |
|---|---|---|
| benh-gan-than-mu-ca-tra-dau-hieu-cach-phong | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| benh-lien-cau-khuan-ca-ro-phi-nhan-biet-phong-benh | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| nuoi-ca-ro-phi-ao-dat-mat-do-thuc-an-quan-ly-nuoc | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| nuoi-ca-loc-ao-dat-be-bat-mat-do-thuc-an | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| ca-noi-dau-thieu-oxy-nguyen-nhan-cach-xu-ly | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| ky-sinh-trung-tren-ca-trung-banh-xe-san-la-mang | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| cach-tinh-luong-thuc-an-cho-ca-nuoi-ao | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| benh-xuat-huyet-dom-do-tren-ca-nguyen-nhan-cach-phong | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 |
| ky-thuat-nuoi-tom-cang-xanh-ao-dat | AI (ComfyUI Z-Image Turbo) | AI: a1, a2 (khi chưa có: ảnh Pexels nhóm ao nuôi ở trên) |
| thay-nuoc-ao-nuoi-ca-khi-nao-bao-nhieu | AI (ComfyUI Z-Image Turbo) | Ảnh Pexels nhóm ao nuôi ở trên |

## Ảnh thật Pexels, lô H và I (bài viết 29/11/2026)

12 bài dưới đây dùng **ảnh chụp thật** (không phải ảnh AI) từ Pexels, giấy phép [Pexels License](https://www.pexels.com/license/) (dùng thương mại miễn phí, không bắt buộc ghi nguồn; vẫn ghi tên tác giả để minh bạch). Ảnh gốc tải bản lớn nhất (cỡ gốc ghi trong bảng); bìa 4K 3840×2160 và các bản 1920/1280/640 do `scripts/covers/build.js <thư-mục-ảnh-gốc> --chi <slug>` dựng; ảnh trong bài `photos/<id>.webp` 1600×900 (chọn theo đề tài ở `PHOTO_INLINE`, `scripts/covers/map.js`). Ảnh chỉ để minh họa, không phải ao nuôi hay sản phẩm của Thủy Sản Tím.

| Mã ảnh Pexels | Tác giả (Pexels) | Nội dung | Cỡ gốc (px) | Dùng cho | Trang ảnh |
|---|---|---|---|---|---|
| 14024725 | Quang Nguyen Vinh | Ao nuôi tôm có dàn quạt nước | 7324×4885 | Bìa khi-doc-no2-trong-ao-nuoi-tom; trong bài EHP, cong thân | https://www.pexels.com/photo/14024725/ |
| 14024728 | Quang Nguyen Vinh | Ao nuôi tôm có quạt nước | 7952×5304 | Trong bài Vibrio, các loại tảo | https://www.pexels.com/photo/14024728/ |
| 6416344 | Quang Nguyen Vinh | Ao nuôi có dàn quạt nước, nhà ven ao | 9504×6336 | Bìa phong-benh-dom-trang-tom-the-an-toan-sinh-hoc; trong bài NO2, thiết kế trại | https://www.pexels.com/photo/6416344/ |
| 8325939 | Kindel Media | Chuẩn bị mẫu soi kính hiển vi | 4801×3601 | Bìa kiem-soat-vibrio-trong-ao-nuoi-tom; trong bài PCR | https://www.pexels.com/photo/8325939/ |
| 4033019 | Edward Jenner | Kỹ thuật viên dùng kính hiển vi | 5000×3333 | Bìa xet-nghiem-pcr-tom-giong-xet-benh-gi; trong bài NO2, EHP | https://www.pexels.com/photo/4033019/ |
| 16521538 | Viet Chi Go | Tôm thẻ chân trắng trên tay | 4608×3072 | Bìa benh-ehp-vi-bao-tu-trung-tren-tom-the; trong bài Vibrio, PCR, cong thân | https://www.pexels.com/photo/16521538/ |
| 16582780 | Viet Chi Go | Tôm thẻ chân trắng trên tay | 4608×3072 | Bìa tom-cong-than-duc-co-nguyen-nhan-cach-xu-ly (lật ngang); trong bài đốm trắng, 2 giai đoạn | https://www.pexels.com/photo/16582780/ |
| 7509423 | NC Farm Bureau (Mark) | Người nuôi vệ sinh bể nuôi | 4155×2775 | Bìa nuoi-tom-2-giai-doan-uong-tom-giong (lật ngang) | https://www.pexels.com/photo/7509423/ |
| 39930943 | Thai Hoang | Cụm ao, bể tròn nhìn từ trên cao (Việt Nam) | 2914×2186 | Trong bài 2 giai đoạn, thiết kế trại | https://www.pexels.com/photo/39930943/ |
| 28451983 | Victor Moragriega | Tảo nở hoa trên kênh nước | 7360×4912 | Bìa cac-loai-tao-trong-ao-nuoi-tom | https://www.pexels.com/photo/28451983/ |
| 22214709 | Alfo Medeiros | Tảo dày trên mặt nước, chụp từ trên cao | 6048×4024 | Trong bài các loại tảo | https://www.pexels.com/photo/22214709/ |
| 39043216 | Thanh Van | Khu nuôi thủy sản ở Phú Thọ | 4096×3072 | Bìa xu-ly-phen-ao-nuoi-tom; trong bài cá tra | https://www.pexels.com/photo/39043216/ |
| 35383563 | An Aussie in Vietnam | Kênh rạch vùng nông thôn Việt Nam | 4032×3024 | Trong bài phèn | https://www.pexels.com/photo/35383563/ |
| 15712332 | Huahin Pilot (Land Real Estate Droner) | Khu ao nuôi, kênh cấp nhìn từ trên cao | 5472×3648 | Bìa thiet-ke-trai-nuoi-tom-ao-lang-ao-xu-ly; trong bài đốm trắng | https://www.pexels.com/photo/15712332/ |
| 35383540 | An Aussie in Vietnam | Đồng ruộng, mương vườn vùng ĐBSCL từ trên cao | 4032×3024 | Bìa mo-hinh-nuoi-tom-lua | https://www.pexels.com/photo/35383540/ |
| 35245556 | Ca Sim | Ruộng lúa ở Cần Thơ | 1707×2560 | Trong bài tôm – lúa | https://www.pexels.com/photo/35245556/ |
| 17091518 | Stuti | Tôm càng xanh trên tay | 6000×4000 | Trong bài tôm – lúa | https://www.pexels.com/photo/17091518/ |
| 29994589 | Jubayer WH | Ao đất nuôi cá, bờ ao | 4032×3024 | Bìa ky-thuat-nuoi-ca-tra-thuong-pham-ao-dat; trong bài phèn | https://www.pexels.com/photo/29994589/ |
| 7509417 | NC Farm Bureau (Mark) | Cá ăn mạnh trong bể nuôi | 4240×2832 | Trong bài cá tra | https://www.pexels.com/photo/7509417/ |

Lô J (02/12/2026) — dùng lại ảnh đã có trong bảng:
- 38409888 → bìa bang-nguong-an-toan-moi-truong-ao-nuoi-tom-ca
- 16582780 → bìa lich-cham-soc-tom-the-theo-ngay-tuoi
- 7509417 → bìa cac-benh-thuong-gap-tren-ca-tra-va-ca-ro-phi
- 4033019 → bìa su-dung-khang-sinh-dung-luat-trong-nuoi-thuy-san
